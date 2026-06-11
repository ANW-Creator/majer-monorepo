"""
Signal Engine Scheduler.

Runs the bias detector every 5 minutes during Killzones, pauses otherwise.
Sends the result to the MT5/IB bridge via HTTP.

Killzones (CET):
  London: 09:00 – 11:30
  New York: 14:30 – 16:30 (adjusts for US DST automatically)

Usage:
  python -m nova_ea.signal_engine.scheduler
"""

from __future__ import annotations

import logging
import time
from datetime import datetime
from typing import Any

import pytz
import requests

from .bias_detector import detect_bias, BiasResult

logger = logging.getLogger(__name__)

BRIDGE_URL = "http://127.0.0.1:8000/internal/bias"
CHECK_INTERVAL_SEC = 300  # 5 minutes
SYMBOLS = ["XAUUSD"]

_CET = pytz.timezone("Europe/Berlin")
_NY = pytz.timezone("America/New_York")


def _in_killzone() -> bool:
    now_cet = datetime.now(_CET)
    hour_cet = now_cet.hour + now_cet.minute / 60

    # London killzone: 09:00–11:30 CET
    if 9.0 <= hour_cet <= 11.5:
        return True

    # NY killzone: 09:30–11:30 NY time (DST-aware)
    now_ny = datetime.now(_NY)
    hour_ny = now_ny.hour + now_ny.minute / 60
    if 9.5 <= hour_ny <= 11.5:
        return True

    return False


def _send_bias(result: BiasResult, symbol: str) -> None:
    payload = {
        "symbol": symbol,
        "bias": result.bias,
        "zone": result.zone,
        "trade_allowed": result.trade_allowed,
        "votes": result.votes,
        "swing_high_4h": result.swing_high_4h,
        "swing_low_4h": result.swing_low_4h,
        "midpoint_4h": result.midpoint_4h,
        "current_price": result.current_price,
    }
    try:
        resp = requests.post(BRIDGE_URL, json=payload, timeout=5)
        if resp.status_code != 200:
            logger.warning("Bridge returned %d: %s", resp.status_code, resp.text[:200])
    except requests.RequestException as exc:
        logger.warning("Could not reach bridge: %s", exc)


def run_once() -> None:
    """Run one bias detection cycle for all symbols and send to bridge."""
    for symbol in SYMBOLS:
        try:
            result = detect_bias(symbol)
            logger.info(
                "%s bias=%s zone=%s trade_allowed=%s votes=%s",
                symbol, result.bias, result.zone, result.trade_allowed, result.votes,
            )
            _send_bias(result, symbol)
        except Exception as exc:
            logger.error("Bias detection failed for %s: %s", symbol, exc)


def run_loop() -> None:
    """Main loop: check killzones, run every 5min when active."""
    logger.info("Signal Engine scheduler started. Symbols: %s", SYMBOLS)
    while True:
        if _in_killzone():
            logger.info("In Killzone — running bias detection")
            run_once()
        else:
            logger.debug("Outside Killzone — sleeping")
        time.sleep(CHECK_INTERVAL_SEC)


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
    run_loop()
