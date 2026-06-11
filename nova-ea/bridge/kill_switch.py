"""
Kill Switch — runs every 60 seconds as a background daemon.
Enforces: daily DD limit, ATR spike halt, rollover blackout,
Friday no-new-positions, pre-event position protection.
This must be the FIRST service started. No trading without it active.
"""

import os
import time
import logging
from datetime import datetime, timedelta, date
from zoneinfo import ZoneInfo
from typing import Optional

import MetaTrader5 as mt5
import requests
from sqlalchemy import create_engine, text

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [KILL_SWITCH] %(levelname)s %(message)s",
)
log = logging.getLogger(__name__)

DATABASE_URL    = os.environ["DATABASE_URL"]
TELEGRAM_TOKEN  = os.environ["TELEGRAM_BOT_TOKEN"]
TELEGRAM_CHAT   = os.environ["TELEGRAM_CHAT_ID"]
BRIDGE_HALT_FLAG = "/tmp/trading_halt.flag"   # simple file-based halt signal

DAILY_DD_PCT_LIMIT   = float(os.environ.get("DAILY_DD_PCT",   "2.5"))
ATR_SPIKE_MULTIPLIER = float(os.environ.get("ATR_SPIKE_MULT", "3.0"))
ATR_SPIKE_HALT_HOURS = int(os.environ.get("ATR_SPIKE_HALT_H",  "4"))
ATR_LOOKBACK_DAYS    = int(os.environ.get("ATR_LOOKBACK_DAYS", "5"))
ROLLOVER_START_H     = 23
ROLLOVER_START_M     = 55
ROLLOVER_END_H       = 0
ROLLOVER_END_M       = 15
FRIDAY_HALT_H        = 21
PRE_EVENT_MINUTES    = 30
HIGH_RISK_EVENTS     = ["NFP", "FOMC", "CPI", "BOE_RATE", "RBA_RATE", "RBNZ_RATE"]

engine = create_engine(DATABASE_URL, pool_size=2, max_overflow=1, pool_recycle=1800)
BERLIN = ZoneInfo("Europe/Berlin")
NY     = ZoneInfo("America/New_York")


# ─── Telegram ─────────────────────────────────────────────────────────────────

def send_telegram(message: str, level: str = "WARN") -> None:
    prefix = {"INFO": "ℹ️", "WARN": "⚠️", "ERROR": "🚨", "CRITICAL": "🛑"}.get(level, "📢")
    try:
        requests.post(
            f"https://api.telegram.org/bot{TELEGRAM_TOKEN}/sendMessage",
            json={"chat_id": TELEGRAM_CHAT, "text": f"{prefix} Nova-EA Kill Switch\n{message}"},
            timeout=5,
        )
    except Exception as e:
        log.error("Telegram send failed: %s", e)


# ─── Halt / Resume ────────────────────────────────────────────────────────────

def is_halted() -> bool:
    return os.path.exists(BRIDGE_HALT_FLAG)


def set_halt(reason: str, duration_hours: float = 24) -> None:
    resume_at = datetime.now(BERLIN) + timedelta(hours=duration_hours)
    with open(BRIDGE_HALT_FLAG, "w") as f:
        f.write(f"{reason}|{resume_at.isoformat()}")
    log.warning("HALT SET: %s (until %s)", reason, resume_at)
    send_telegram(f"HALT: {reason}\nResumes: {resume_at.strftime('%Y-%m-%d %H:%M CET')}", "CRITICAL")
    _log_event("HALT_TRIGGERED", reason, "CRITICAL")


def check_auto_resume() -> None:
    if not os.path.exists(BRIDGE_HALT_FLAG):
        return
    try:
        content = open(BRIDGE_HALT_FLAG).read()
        reason, resume_str = content.split("|", 1)
        resume_at = datetime.fromisoformat(resume_str)
        if datetime.now(BERLIN) >= resume_at:
            os.remove(BRIDGE_HALT_FLAG)
            log.info("Halt auto-resumed after %s", reason)
            send_telegram(f"Halt LIFTED: {reason}. Trading resumed.", "INFO")
    except Exception:
        pass


# ─── MT5 Helpers ──────────────────────────────────────────────────────────────

def ensure_mt5() -> bool:
    if not mt5.initialize():
        log.error("MT5 init failed: %s", mt5.last_error())
        return False
    return True


def get_account_equity() -> Optional[float]:
    info = mt5.account_info()
    return info.equity if info else None


def close_all_positions(reason: str) -> None:
    if not ensure_mt5():
        return
    positions = mt5.positions_get()
    if not positions:
        return
    for pos in positions:
        direction = mt5.ORDER_TYPE_SELL if pos.type == mt5.POSITION_TYPE_BUY else mt5.ORDER_TYPE_BUY
        tick = mt5.symbol_info_tick(pos.symbol)
        price = tick.bid if direction == mt5.ORDER_TYPE_SELL else tick.ask
        req = {
            "action":   mt5.TRADE_ACTION_DEAL,
            "symbol":   pos.symbol,
            "volume":   pos.volume,
            "type":     direction,
            "position": pos.ticket,
            "price":    price,
            "deviation": 20,
            "magic":    pos.magic,
            "comment":  f"kill_switch:{reason}",
            "type_time": mt5.ORDER_TIME_GTC,
            "type_filling": mt5.ORDER_FILLING_IOC,
        }
        result = mt5.order_send(req)
        if result.retcode != mt5.TRADE_RETCODE_DONE:
            log.error("Failed to close %d: retcode %d", pos.ticket, result.retcode)
        else:
            log.info("Closed position %d (%s %s)", pos.ticket, pos.symbol, reason)


# ─── Daily Drawdown Check ─────────────────────────────────────────────────────

def _get_daily_high_equity() -> Optional[float]:
    try:
        with engine.connect() as conn:
            row = conn.execute(text(
                "SELECT high_equity FROM performance_daily WHERE date = :d"
            ), {"d": date.today()}).fetchone()
            return float(row[0]) if row and row[0] else None
    except Exception:
        return None


def _upsert_daily_high(equity: float) -> None:
    try:
        with engine.connect() as conn:
            conn.execute(text("""
                INSERT INTO performance_daily (date, opening_equity, high_equity)
                VALUES (:d, :eq, :eq)
                ON CONFLICT (date) DO UPDATE
                  SET high_equity = GREATEST(performance_daily.high_equity, EXCLUDED.high_equity)
            """), {"d": date.today(), "eq": equity})
            conn.commit()
    except Exception as e:
        log.error("DB upsert daily high: %s", e)


def check_daily_drawdown() -> bool:
    """Returns True if kill switch should trigger."""
    equity = get_account_equity()
    if equity is None:
        return False
    _upsert_daily_high(equity)
    high_eq = _get_daily_high_equity()
    if not high_eq or high_eq <= 0:
        return False
    dd_pct = (high_eq - equity) / high_eq * 100
    if dd_pct >= DAILY_DD_PCT_LIMIT:
        log.critical("DAILY DD %.2f%% >= %.2f%% LIMIT", dd_pct, DAILY_DD_PCT_LIMIT)
        return True
    return False


# ─── ATR Spike ────────────────────────────────────────────────────────────────

def _get_atr(symbol: str, timeframe: int, period: int) -> Optional[float]:
    rates = mt5.copy_rates_from_pos(symbol, timeframe, 0, period + 1)
    if rates is None or len(rates) < period + 1:
        return None
    highs  = [r["high"] for r in rates[:-1]]
    lows   = [r["low"]  for r in rates[:-1]]
    closes = [r["close"] for r in rates[:-1]]
    trs = []
    for i in range(1, len(closes)):
        tr = max(highs[i] - lows[i], abs(highs[i] - closes[i-1]), abs(lows[i] - closes[i-1]))
        trs.append(tr)
    return sum(trs[-period:]) / period if trs else None


def check_atr_spike(symbol: str = "XAUUSD") -> bool:
    current_atr = _get_atr(symbol, mt5.TIMEFRAME_M5, 14)
    if current_atr is None:
        return False
    avg_bars = ATR_LOOKBACK_DAYS * 24 * 12  # 5m bars per day
    rates = mt5.copy_rates_from_pos(symbol, mt5.TIMEFRAME_M5, 0, avg_bars + 14)
    if rates is None:
        return False
    baseline_atrs = []
    for i in range(14, min(avg_bars, len(rates))):
        chunk = rates[i-14:i]
        trs   = []
        for j in range(1, len(chunk)):
            tr = max(chunk[j]["high"] - chunk[j]["low"],
                     abs(chunk[j]["high"] - chunk[j-1]["close"]),
                     abs(chunk[j]["low"]  - chunk[j-1]["close"]))
            trs.append(tr)
        if trs:
            baseline_atrs.append(sum(trs) / len(trs))
    if not baseline_atrs:
        return False
    avg_baseline = sum(baseline_atrs) / len(baseline_atrs)
    if current_atr > avg_baseline * ATR_SPIKE_MULTIPLIER:
        log.warning("ATR spike: %.5f > %.5f * %.1f", current_atr, avg_baseline, ATR_SPIKE_MULTIPLIER)
        return True
    return False


# ─── Time Rules ───────────────────────────────────────────────────────────────

def is_rollover_period() -> bool:
    now = datetime.now(BERLIN)
    h, m = now.hour, now.minute
    if h == ROLLOVER_START_H and m >= ROLLOVER_START_M:
        return True
    if h == ROLLOVER_END_H and m <= ROLLOVER_END_M:
        return True
    return False


def is_friday_halt() -> bool:
    now = datetime.now(BERLIN)
    return now.weekday() == 4 and (now.hour > FRIDAY_HALT_H or
           (now.hour == FRIDAY_HALT_H and now.minute >= 0))


# ─── Pre-Event Protection ─────────────────────────────────────────────────────

def _get_upcoming_high_impact_events() -> list[str]:
    """
    Queries n8n-populated news table for upcoming events within 30 minutes.
    Returns list of event names.
    """
    try:
        with engine.connect() as conn:
            rows = conn.execute(text("""
                SELECT event_name FROM news_events
                WHERE event_time BETWEEN NOW() AND NOW() + INTERVAL ':minutes minutes'
                  AND impact = 'HIGH'
            """), {"minutes": PRE_EVENT_MINUTES}).fetchall()
            return [r[0] for r in rows]
    except Exception:
        return []


def _move_to_breakeven(pos) -> None:
    if not ensure_mt5():
        return
    spread = mt5.symbol_info(pos.symbol).spread * mt5.symbol_info(pos.symbol).point
    be_price = pos.price_open + spread if pos.type == mt5.POSITION_TYPE_BUY else pos.price_open - spread
    req = {
        "action":   mt5.TRADE_ACTION_SLTP,
        "symbol":   pos.symbol,
        "position": pos.ticket,
        "sl":       be_price,
        "tp":       pos.tp,
    }
    mt5.order_send(req)
    log.info("Moved BE for ticket %d (pre-event protection)", pos.ticket)


def pre_event_protection() -> None:
    events = _get_upcoming_high_impact_events()
    if not events:
        return
    log.warning("Pre-event protection triggered: %s", events)
    positions = mt5.positions_get() or []
    account = mt5.account_info()
    if not account:
        return
    equity = account.equity
    risk_per_trade = equity * 0.005  # conservative 0.5% reference
    for pos in positions:
        pnl = pos.profit
        if pnl > 0:
            _move_to_breakeven(pos)
        elif pnl < -(risk_per_trade * 0.5):
            close_all_positions(f"pre_event:{events[0]}")


# ─── Logging ──────────────────────────────────────────────────────────────────

def _log_event(event_type: str, message: str, severity: str = "INFO") -> None:
    try:
        with engine.connect() as conn:
            conn.execute(text("""
                INSERT INTO system_events (event_type, severity, message)
                VALUES (:et, :sv, :msg)
            """), {"et": event_type, "sv": severity, "msg": message})
            conn.commit()
    except Exception as e:
        log.error("DB log_event failed: %s", e)


# ─── Main Loop ────────────────────────────────────────────────────────────────

def run() -> None:
    log.info("Kill Switch daemon started. DD limit: %.1f%%", DAILY_DD_PCT_LIMIT)
    send_telegram("Kill Switch daemon STARTED", "INFO")

    while True:
        try:
            check_auto_resume()

            if not is_halted():
                # 1. Daily drawdown
                if check_daily_drawdown():
                    close_all_positions("daily_dd_limit")
                    set_halt("DAILY_DD_LIMIT", 24)

                # 2. ATR spike (per active asset)
                elif check_atr_spike("XAUUSD"):
                    set_halt("ATR_SPIKE_XAUUSD", ATR_SPIKE_HALT_HOURS)

                # 3. Friday halt (no new positions — bridge reads halt flag)
                elif is_friday_halt() and not is_halted():
                    set_halt("FRIDAY_HALT", 60)  # auto-lifts Monday

                # 4. Pre-event protection (does not halt, just adjusts positions)
                else:
                    pre_event_protection()

            # Rollover period: write a short-lived flag
            if is_rollover_period():
                with open("/tmp/rollover_active.flag", "w") as f:
                    f.write("1")
            else:
                try:
                    os.remove("/tmp/rollover_active.flag")
                except FileNotFoundError:
                    pass

        except Exception as e:
            log.error("Kill switch loop error: %s", e)

        time.sleep(60)


if __name__ == "__main__":
    run()
