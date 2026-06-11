"""
MT5 Bridge — executes orders received from webhook_receiver.py.
Implements all pre-flight checks before sending any order to MT5.
All 10 critical blindspot defences are wired in here.
"""

import os
import json
import logging
import hashlib
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
from typing import Optional

import MetaTrader5 as mt5
import requests
from sqlalchemy import create_engine, text

log = logging.getLogger(__name__)

DATABASE_URL   = os.environ["DATABASE_URL"]
TELEGRAM_TOKEN = os.environ["TELEGRAM_BOT_TOKEN"]
TELEGRAM_CHAT  = os.environ["TELEGRAM_CHAT_ID"]
MAGIC_NUMBER   = int(os.environ.get("EA_MAGIC", "202600001"))

BERLIN = ZoneInfo("Europe/Berlin")
NY     = ZoneInfo("America/New_York")

engine = create_engine(DATABASE_URL, pool_size=5, max_overflow=3, pool_recycle=1800)

ASSET_CONFIG = {
    "XAUUSD": {"pip_size": 0.01, "pip_value": 1.0,  "max_slippage_pips": 30.0, "max_spread_pips": 5.0},
    "EURUSD": {"pip_size": 0.0001, "pip_value": 10.0, "max_slippage_pips": 5.0,  "max_spread_pips": 1.5},
    "GBPUSD": {"pip_size": 0.0001, "pip_value": 10.0, "max_slippage_pips": 7.0,  "max_spread_pips": 2.0},
    "BTCUSD": {"pip_size": 1.0,    "pip_value": 1.0,  "max_slippage_pips": 100.0, "max_spread_pips": 50.0},
}

LOCAL_CACHE = "/tmp/trade_cache.json"


# ─── Telegram ─────────────────────────────────────────────────────────────────

def send_telegram(msg: str, level: str = "INFO") -> None:
    prefix = {"INFO": "ℹ️", "WARN": "⚠️", "ERROR": "🚨", "CRITICAL": "🛑"}.get(level, "📢")
    try:
        requests.post(
            f"https://api.telegram.org/bot{TELEGRAM_TOKEN}/sendMessage",
            json={"chat_id": TELEGRAM_CHAT, "text": f"{prefix} MT5 Bridge\n{msg}"},
            timeout=5,
        )
    except Exception:
        pass


# ─── Pre-Flight Checks ────────────────────────────────────────────────────────

def _pip_value(symbol: str) -> float:
    cfg = ASSET_CONFIG.get(symbol, {})
    return cfg.get("pip_size", 0.0001)


def is_halt_active() -> bool:
    return os.path.exists("/tmp/trading_halt.flag")


def is_rollover() -> bool:
    return os.path.exists("/tmp/rollover_active.flag")


def check_spread(symbol: str, lookback_minutes: int = 60) -> tuple[bool, float, float]:
    """Returns (ok, current_spread_pips, avg_spread_pips).
    Uses MT5's actual spread field from copy_rates — not candle body size.
    """
    tick = mt5.symbol_info_tick(symbol)
    if not tick:
        return False, 0, 0
    sym_info = mt5.symbol_info(symbol)
    if not sym_info:
        return False, 0, 0
    pip = _pip_value(symbol)
    current_spread_pips = (tick.ask - tick.bid) / pip

    rates = mt5.copy_rates_from_pos(symbol, mt5.TIMEFRAME_M1, 0, lookback_minutes)
    if rates is None or len(rates) < 5:
        return False, current_spread_pips, 0

    # MT5 copy_rates returns spread in points; convert to pips
    avg_spread_pips = sum(r["spread"] for r in rates) / len(rates) * sym_info.point / pip

    max_allowed = ASSET_CONFIG.get(symbol, {}).get("max_spread_pips", 5.0)
    ok = current_spread_pips <= avg_spread_pips * 1.5
    return ok, current_spread_pips, avg_spread_pips


def check_slippage(symbol: str, signal_price: float, direction: str) -> tuple[bool, float]:
    """Returns (ok, slippage_pips). If slippage too large, use limit order instead."""
    tick = mt5.symbol_info_tick(symbol)
    if not tick:
        return False, 999
    current = tick.ask if direction == "long" else tick.bid
    pip = _pip_value(symbol)
    slippage_pips = abs(current - signal_price) / pip
    max_slip = ASSET_CONFIG.get(symbol, {}).get("max_slippage_pips", 30.0)
    return slippage_pips <= max_slip, slippage_pips


def _is_trade_expired(current_price: float, tp1: float, sl: float, direction: str) -> bool:
    """Returns True if the trade setup expired while queued (TP1 or SL already hit)."""
    if direction == "long":
        return current_price >= tp1 or current_price <= sl
    return current_price <= tp1 or current_price >= sl


def check_margin(symbol: str, lot_size: float, direction: str) -> tuple[bool, float, float]:
    """Returns (ok, margin_required, free_margin)."""
    order_type = mt5.ORDER_TYPE_BUY if direction == "long" else mt5.ORDER_TYPE_SELL
    tick = mt5.symbol_info_tick(symbol)
    if not tick:
        return False, 0, 0
    price = tick.ask if direction == "long" else tick.bid
    margin = mt5.order_calc_margin(order_type, symbol, lot_size, price)
    account = mt5.account_info()
    if margin is None or account is None:
        return False, 0, 0
    free = account.margin_free
    ok = margin <= free * 0.90
    return ok, margin, free


def revalidate_broker_levels(symbol: str, sweep_level_price: float,
                              direction: str, minutes_back: int = 5) -> tuple[bool, str]:
    """Checks if the sweep actually happened in MT5 broker ticks (not just TV feed)."""
    from_time = datetime.now() - timedelta(minutes=minutes_back)
    ticks = mt5.copy_ticks_from(symbol, from_time, 2000, mt5.COPY_TICKS_ALL)
    if ticks is None or len(ticks) == 0:
        return False, "no_tick_data"  # fail-closed: no data = no trade

    pip       = _pip_value(symbol)
    tolerance = 50 * pip  # 50 pips tolerance for feed discrepancy

    if direction == "long":
        broker_low = min(t["bid"] for t in ticks)
        if broker_low > sweep_level_price + tolerance:
            return False, f"sweep_not_in_broker_feed (broker_low={broker_low:.5f}, level={sweep_level_price:.5f})"
    else:
        broker_high = max(t["ask"] for t in ticks)
        if broker_high < sweep_level_price - tolerance:
            return False, f"sweep_not_in_broker_feed (broker_high={broker_high:.5f}, level={sweep_level_price:.5f})"

    return True, "ok"


def calculate_lot_size(symbol: str, account_equity: float, risk_pct: float,
                       sl_price: float, entry_price: float) -> float:
    """Position sizing: lot = (equity × risk%) / (SL_pips × pip_value)."""
    pip = _pip_value(symbol)
    pip_val = ASSET_CONFIG.get(symbol, {}).get("pip_value", 10.0)
    sl_pips = abs(entry_price - sl_price) / pip
    if sl_pips <= 0:
        return 0.01
    risk_amount = account_equity * (risk_pct / 100)
    lot = risk_amount / (sl_pips * pip_val)
    lot = round(lot, 2)
    max_lot = float(os.environ.get("MAX_LOT_LEARNING", "0.10"))
    return min(max(lot, 0.01), max_lot)


# ─── Trade Logging ────────────────────────────────────────────────────────────

def _cache_trade_locally(payload: dict) -> None:
    try:
        cache = json.loads(open(LOCAL_CACHE).read()) if os.path.exists(LOCAL_CACHE) else []
        cache.append(payload)
        with open(LOCAL_CACHE, "w") as f:
            json.dump(cache, f)
        if len(cache) >= 5:
            set_halt_from_bridge("DB_FAILURE_CACHE_FULL")
    except Exception as e:
        log.error("Cache write failed: %s", e)


def log_trade_to_db(payload: dict) -> Optional[str]:
    try:
        with engine.connect() as conn:
            row = conn.execute(text("""
                INSERT INTO trades (
                    asset, direction, status, signal_price, lot_size,
                    base_risk_pct, cot_bias_factor, effective_risk_pct,
                    sl_price, tp1_price, tp2_price, sweep_level,
                    entry_tf, neuralib_q_long, neuralib_q_flat, neuralib_q_short,
                    account_equity_at_entry
                ) VALUES (
                    :asset, :direction, 'pending', :signal_price, :lot_size,
                    :base_risk_pct, :cot_bias, :eff_risk,
                    :sl_price, :tp1_price, :tp2_price, :sweep_level,
                    :entry_tf, :q_long, :q_flat, :q_short, :equity
                ) RETURNING id
            """), payload)
            conn.commit()
            return str(row.fetchone()[0])
    except Exception as e:
        log.error("DB log trade: %s", e)
        _cache_trade_locally(payload)
        return None


def update_trade(trade_id: str, **kwargs) -> None:
    if not trade_id:
        return
    try:
        set_clause = ", ".join(f"{k} = :{k}" for k in kwargs)
        kwargs["trade_id"] = trade_id
        with engine.connect() as conn:
            conn.execute(text(f"UPDATE trades SET {set_clause} WHERE id = :trade_id"), kwargs)
            conn.commit()
    except Exception as e:
        log.error("DB update trade: %s", e)


def set_halt_from_bridge(reason: str) -> None:
    with open("/tmp/trading_halt.flag", "w") as f:
        f.write(f"{reason}|never_auto_resume")
    send_telegram(f"Bridge set HALT: {reason}", "CRITICAL")


# ─── Order Execution ──────────────────────────────────────────────────────────

def execute_signal(signal: dict) -> dict:
    """
    Main entry point. Runs all pre-flight checks then sends order.
    Returns result dict with status and details.
    """
    symbol    = signal["asset"]
    direction = signal["direction"]
    sig_price = float(signal["entry_price"])
    sl_price  = float(signal["sl_price"])
    tp1_price = float(signal["tp1_price"])
    tp2_price = float(signal["tp2_price"])
    cot_bias  = float(signal.get("cot_bias", 1.0))
    sweep_lvl_price = float(signal.get("sweep_level_price", sig_price))

    # ── Pre-flight checks ────────────────────────────────────────────────────

    if is_halt_active():
        return {"status": "rejected", "reason": "halt_active"}

    if is_rollover():
        return {"status": "rejected", "reason": "rollover_blackout"}

    if not mt5.initialize():
        return {"status": "rejected", "reason": "mt5_not_connected"}

    account = mt5.account_info()
    if not account:
        return {"status": "rejected", "reason": "no_account_info"}

    equity = account.equity

    # Spread check
    spread_ok, cur_spread, avg_spread = check_spread(symbol)
    if not spread_ok:
        return {"status": "rejected", "reason": f"spread_too_high:{cur_spread:.1f}pips"}

    # Margin check
    base_risk_pct = float(signal.get("base_risk_pct", 0.5))
    eff_risk_pct  = base_risk_pct * cot_bias
    lot_size = calculate_lot_size(symbol, equity, eff_risk_pct, sl_price, sig_price)
    margin_ok, margin_req, free_margin = check_margin(symbol, lot_size, direction)
    if not margin_ok:
        return {"status": "rejected", "reason": f"insufficient_margin:{margin_req:.2f}>{free_margin:.2f}"}

    # Broker-level sweep revalidation
    sweep_ok, sweep_msg = revalidate_broker_levels(symbol, sweep_lvl_price, direction)
    if not sweep_ok:
        return {"status": "rejected", "reason": sweep_msg}

    # Slippage check — FVG entry is time-sensitive: discard rather than limit-order
    slippage_ok, slippage_pips = check_slippage(symbol, sig_price, direction)
    if not slippage_ok:
        log.warning("Signal expired: slippage %.1fpips exceeds limit for %s", slippage_pips, symbol)
        send_telegram(
            f"Signal DROPPED (slippage {slippage_pips:.0f} pips)\n{direction.upper()} {symbol}",
            "WARN",
        )
        return {"status": "rejected", "reason": f"slippage_exceeded:{slippage_pips:.1f}pips"}

    tick = mt5.symbol_info_tick(symbol)
    if not tick:
        return {"status": "rejected", "reason": "no_tick_data"}

    order_type  = mt5.ORDER_TYPE_BUY  if direction == "long"  else mt5.ORDER_TYPE_SELL
    entry_price = tick.ask            if direction == "long"  else tick.bid

    # Final price-range sanity check: discard if TP1/SL already passed during latency
    if _is_trade_expired(entry_price, tp1_price, sl_price, direction):
        reason = "tp1_or_sl_already_hit"
        log.warning("Trade expired before execution: %s %s (price=%.5f tp1=%.5f sl=%.5f)",
                    direction, symbol, entry_price, tp1_price, sl_price)
        return {"status": "rejected", "reason": reason}

    # ── Log trade to DB before sending ───────────────────────────────────────

    trade_payload = {
        "asset": symbol, "direction": direction, "signal_price": sig_price,
        "lot_size": lot_size, "base_risk_pct": base_risk_pct, "cot_bias": cot_bias,
        "eff_risk": eff_risk_pct, "sl_price": sl_price, "tp1_price": tp1_price,
        "tp2_price": tp2_price, "sweep_level": signal.get("sweep_level", ""),
        "entry_tf": signal.get("entry_tf", "5m"),
        "q_long": signal.get("neuralib_q_long"), "q_flat": signal.get("neuralib_q_flat"),
        "q_short": signal.get("neuralib_q_short"), "equity": equity,
    }
    trade_id = log_trade_to_db(trade_payload)

    # ── Send Order ────────────────────────────────────────────────────────────

    symbol_info = mt5.symbol_info(symbol)
    filling_mode = symbol_info.filling_mode
    if filling_mode == 0:
        filling = mt5.ORDER_FILLING_FOK
    elif filling_mode == 1:
        filling = mt5.ORDER_FILLING_IOC
    else:
        filling = mt5.ORDER_FILLING_RETURN

    request_params = {
        "action":       mt5.TRADE_ACTION_DEAL,
        "symbol":       symbol,
        "volume":       lot_size,
        "type":         order_type,
        "price":        entry_price,
        "sl":           sl_price,
        "tp":           tp1_price,  # TP1 first; TP2 handled by position_manager
        "deviation":    20,
        "magic":        MAGIC_NUMBER,
        "comment":      f"nova_ea:{signal.get('sweep_level','')}",
        "type_filling": filling,
    }

    result = mt5.order_send(request_params)
    if result is None or result.retcode != mt5.TRADE_RETCODE_DONE:
        code = result.retcode if result else "none"
        log.error("Order failed: retcode=%s symbol=%s lot=%.2f", code, symbol, lot_size)
        update_trade(trade_id, status="error")
        return {"status": "error", "retcode": code}

    update_trade(trade_id, status="open",
                 original_ticket=result.order,
                 position_ticket=result.order,
                 current_volume=lot_size,
                 entry_price=entry_price,
                 spread_at_entry=cur_spread,
                 slippage_pips=slippage_pips)

    log.info("Order placed: %s %s %.2f lots @ %.5f | ticket=%d | trade_id=%s",
             direction.upper(), symbol, lot_size, entry_price, result.order, trade_id)

    send_telegram(
        f"{direction.upper()} {symbol}\n"
        f"Entry: {entry_price:.5f}\n"
        f"SL: {sl_price:.5f}  TP1: {tp1_price:.5f}  TP2: {tp2_price:.5f}\n"
        f"Lot: {lot_size}  Risk: {eff_risk_pct:.2f}%  COT: {cot_bias}×\n"
        f"Sweep: {signal.get('sweep_level','')}  Slippage: {slippage_pips:.1f} pips",
        "INFO"
    )

    return {
        "status":   "executed",
        "ticket":   result.order,
        "trade_id": trade_id,
        "lot_size": lot_size,
        "entry":    entry_price,
        "slippage_pips": slippage_pips,
    }
