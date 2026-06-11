"""
Position Manager — monitors open trades every 30 seconds.
Handles: Break-Even logic, TP1 partial close (50%), ticket tracking
after partial close (prevents blind-running remainder), TP2 management.
"""

import logging
import os
import time
from zoneinfo import ZoneInfo

import MetaTrader5 as mt5
from sqlalchemy import text

from mt5_bridge import engine, send_telegram, MAGIC_NUMBER, _pip_value

log = logging.getLogger(__name__)
BERLIN = ZoneInfo("Europe/Berlin")
CHECK_INTERVAL = 5   # seconds — tighter loop needed for 5m Gold entries


def _get_open_trades() -> list[dict]:
    try:
        with engine.connect() as conn:
            rows = conn.execute(text("""
                SELECT id, asset, direction, original_ticket, position_ticket,
                       entry_price, sl_price, tp1_price, tp2_price,
                       current_volume, be_moved_at, tp1_hit_at
                FROM trades
                WHERE status IN ('open', 'partial')
            """)).fetchall()
            return [dict(r._mapping) for r in rows]
    except Exception as e:
        log.error("DB get open trades: %s", e)
        return []


def _update_position_after_partial(original_ticket: int, asset: str) -> None:
    """
    After a partial close, MT5 may assign a new ticket to the remaining position.
    This function finds the remaining position by MAGIC_NUMBER and updates the DB.
    """
    positions = mt5.positions_get(symbol=asset) or []
    for pos in positions:
        if pos.magic == MAGIC_NUMBER and pos.symbol == asset:
            try:
                with engine.connect() as conn:
                    conn.execute(text("""
                        UPDATE trades
                        SET position_ticket = :pt,
                            current_volume  = :vol,
                            status          = 'partial'
                        WHERE original_ticket = :ot
                    """), {"pt": pos.ticket, "vol": pos.volume, "ot": original_ticket})
                    conn.commit()
                log.info("Updated position ticket %d → %d after partial close", original_ticket, pos.ticket)
            except Exception as e:
                log.error("DB partial close update: %s", e)
            return


def partial_close_tp1(trade: dict) -> bool:
    """Closes 50% of position at TP1. Returns True on success."""
    ticket = trade["position_ticket"]
    asset  = trade["asset"]
    vol    = trade["current_volume"]
    close_vol = round(vol / 2, 2)
    if close_vol < 0.01:
        close_vol = 0.01

    pos_list = mt5.positions_get(ticket=ticket)
    if not pos_list:
        log.warning("Position %d not found for partial close", ticket)
        return False

    pos = pos_list[0]
    direction = mt5.ORDER_TYPE_SELL if pos.type == mt5.POSITION_TYPE_BUY else mt5.ORDER_TYPE_BUY
    tick = mt5.symbol_info_tick(asset)
    price = tick.bid if direction == mt5.ORDER_TYPE_SELL else tick.ask

    req = {
        "action":       mt5.TRADE_ACTION_DEAL,
        "symbol":       asset,
        "volume":       close_vol,
        "type":         direction,
        "position":     ticket,
        "price":        price,
        "deviation":    20,
        "magic":        MAGIC_NUMBER,
        "comment":      "nova_ea:tp1_partial",
        "type_time":    mt5.ORDER_TIME_GTC,
        "type_filling": mt5.ORDER_FILLING_IOC,
    }
    result = mt5.order_send(req)
    if result is None or result.retcode != mt5.TRADE_RETCODE_DONE:
        log.error("TP1 partial close failed: retcode=%s", result.retcode if result else "none")
        return False

    # Update DB: mark tp1 hit, update ticket (may have changed)
    try:
        with engine.connect() as conn:
            conn.execute(text("""
                UPDATE trades SET tp1_hit_at = NOW(), tp1_price_actual = :price
                WHERE original_ticket = :ot
            """), {"price": price, "ot": trade["original_ticket"]})
            conn.commit()
    except Exception as e:
        log.error("DB tp1 update: %s", e)

    # Re-read new ticket for remaining position
    _update_position_after_partial(trade["original_ticket"], asset)

    send_telegram(
        f"TP1 HIT (50% close)\n{trade['direction'].upper()} {asset}\n"
        f"Closed {close_vol} lots @ {price:.5f}",
        "INFO"
    )
    return True


def move_sl_to_breakeven(trade: dict) -> bool:
    """Moves SL to entry price + spread buffer. Only called once."""
    if trade["be_moved_at"] is not None:
        return False

    ticket = trade["position_ticket"]
    asset  = trade["asset"]
    direction = trade["direction"]

    pos_list = mt5.positions_get(ticket=ticket)
    if not pos_list:
        return False
    pos = pos_list[0]

    symbol_info = mt5.symbol_info(asset)
    spread = symbol_info.spread * symbol_info.point if symbol_info else 0
    entry  = trade["entry_price"]
    be_sl  = entry + spread if direction == "long" else entry - spread

    req = {
        "action":   mt5.TRADE_ACTION_SLTP,
        "symbol":   asset,
        "position": ticket,
        "sl":       be_sl,
        "tp":       pos.tp,
    }
    result = mt5.order_send(req)
    if result is None or result.retcode != mt5.TRADE_RETCODE_DONE:
        log.error("BE move failed ticket %d: retcode=%s", ticket, result.retcode if result else "none")
        return False

    try:
        with engine.connect() as conn:
            conn.execute(text("UPDATE trades SET be_moved_at = NOW() WHERE original_ticket = :ot"),
                         {"ot": trade["original_ticket"]})
            conn.commit()
    except Exception as e:
        log.error("DB BE update: %s", e)

    log.info("BE moved for %s %s ticket=%d @ %.5f", direction, asset, ticket, be_sl)
    return True


def check_positions() -> None:
    if not mt5.initialize():
        return

    trades = _get_open_trades()
    for trade in trades:
        ticket = trade["position_ticket"]
        asset  = trade["asset"]
        direction = trade["direction"]

        pos_list = mt5.positions_get(ticket=ticket)
        if not pos_list:
            # Position closed externally (SL or TP hit)
            try:
                with engine.connect() as conn:
                    conn.execute(text("""
                        UPDATE trades SET status = 'closed', close_time = NOW(),
                        close_reason = 'external'
                        WHERE position_ticket = :t AND status IN ('open','partial')
                    """), {"t": ticket})
                    conn.commit()
            except Exception:
                pass
            continue

        pos      = pos_list[0]
        entry    = trade["entry_price"]
        sl_dist  = abs(entry - trade["sl_price"])
        rr_1to1  = entry + sl_dist if direction == "long" else entry - sl_dist
        tp1      = trade["tp1_price"]
        tp2      = trade["tp2_price"]
        pip      = _pip_value(asset)
        current  = pos.price_current

        # Check TP1
        if trade["tp1_hit_at"] is None:
            tp1_hit = (direction == "long" and current >= tp1) or \
                      (direction == "short" and current <= tp1)
            if tp1_hit:
                partial_close_tp1(trade)

        # Check Break-Even (only after TP1 and after 1:1 RR)
        be_condition = (
            trade["tp1_hit_at"] is not None and
            trade["be_moved_at"] is None and
            ((direction == "long"  and current >= rr_1to1) or
             (direction == "short" and current <= rr_1to1))
        )
        if be_condition:
            move_sl_to_breakeven(trade)

        # If TP1 already hit: update TP to TP2 (for remaining half)
        if trade["tp1_hit_at"] is not None and pos.tp != tp2:
            req = {
                "action":   mt5.TRADE_ACTION_SLTP,
                "symbol":   asset,
                "position": ticket,
                "sl":       pos.sl,
                "tp":       tp2,
            }
            mt5.order_send(req)


def run() -> None:
    log.info("Position Manager daemon started")
    while True:
        try:
            check_positions()
        except Exception as e:
            log.error("Position manager loop: %s", e)
        time.sleep(CHECK_INTERVAL)


if __name__ == "__main__":
    run()
