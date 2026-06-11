"""
Interactive Brokers portfolio tool for Jarvis.

Returns current account summary, open positions, and P&L from IB TWS/Gateway.
Falls back gracefully when IB is not connected (account in verification).
"""

from __future__ import annotations

import sys
import threading
from pathlib import Path
from typing import Any

# IB controller lives in nova-ea/bridge — add to path
_BRIDGE_DIR = Path(__file__).resolve().parents[2] / "nova-ea" / "bridge"
if str(_BRIDGE_DIR) not in sys.path:
    sys.path.insert(0, str(_BRIDGE_DIR))


def get_ib_portfolio(query: str = "") -> str:
    """
    Connect to IB TWS or Gateway and return account summary + open positions.

    Connects to Paper Trading port 7497 by default.
    Returns a human-readable status string suitable for Jarvis TTS.
    """
    try:
        from ibapi.client import EClient
        from ibapi.wrapper import EWrapper
    except ImportError:
        return (
            "Interactive Brokers API not installed. "
            "Run: pip install ibapi==9.81.1.post1"
        )

    try:
        ctrl = _IBPortfolioReader()
        ctrl.connect_and_run(port=7497)
        ready = ctrl.wait_for_ready(timeout=5.0)
    except Exception as exc:
        return _ib_unavailable(str(exc))

    if not ready:
        return _ib_unavailable("TWS/Gateway did not respond within 5 seconds")

    try:
        summary = ctrl.fetch_account_summary(timeout=8.0)
        positions = ctrl.fetch_positions(timeout=8.0)
    except Exception as exc:
        ctrl.disconnect()
        return _ib_unavailable(str(exc))
    finally:
        ctrl.disconnect()

    return _format_portfolio(summary, positions)


def _ib_unavailable(reason: str) -> str:
    return (
        f"Interactive Brokers is not reachable: {reason}. "
        "Your IB account may still be in verification, or TWS/Gateway is not running. "
        "Once verified, start IB Gateway (paper port 7497) and Jarvis will connect automatically."
    )


def _format_portfolio(summary: dict[str, str], positions: list[dict]) -> str:
    lines = ["IB Portfolio Summary"]
    net_liq = summary.get("NetLiquidation", "N/A")
    cash = summary.get("TotalCashValue", "N/A")
    daily_pnl = summary.get("DailyPnL", "N/A")
    unrealized = summary.get("UnrealizedPnL", "N/A")

    lines.append(f"  Net Liquidation: {net_liq}")
    lines.append(f"  Cash: {cash}")
    lines.append(f"  Daily P&L: {daily_pnl}")
    lines.append(f"  Unrealized P&L: {unrealized}")

    if positions:
        lines.append(f"\nOpen Positions ({len(positions)}):")
        for pos in positions[:10]:
            lines.append(
                f"  {pos.get('symbol','?')} {pos.get('pos','?')} @ avg {pos.get('avg_cost','?')} "
                f"— P&L: {pos.get('pnl','?')}"
            )
        if len(positions) > 10:
            lines.append(f"  ... and {len(positions) - 10} more")
    else:
        lines.append("\nNo open positions.")

    return "\n".join(lines)


# ── Minimal IB reader ──────────────────────────────────────────────────────────

class _IBPortfolioReader:
    """Thin EWrapper+EClient wrapper that fetches account data and disconnects."""

    def __init__(self) -> None:
        try:
            from ibapi.client import EClient
            from ibapi.wrapper import EWrapper

            class _Impl(EWrapper, EClient):
                def __init__(inner):
                    EWrapper.__init__(inner)
                    EClient.__init__(inner, inner)
                    inner._ready = threading.Event()
                    inner._acct_done = threading.Event()
                    inner._pos_done = threading.Event()
                    inner.next_order_id = None
                    inner.summary: dict[str, str] = {}
                    inner.positions: list[dict] = []

                def nextValidId(inner, orderId):
                    inner.next_order_id = orderId
                    inner._ready.set()

                def error(inner, reqId, code, msg, *args):
                    if 2000 <= code < 3000:
                        return
                    if code in (502, 504):
                        inner._ready.set()

                def accountSummary(inner, reqId, account, tag, value, currency):
                    inner.summary[tag] = f"{value} {currency}".strip()

                def accountSummaryEnd(inner, reqId):
                    inner._acct_done.set()

                def position(inner, account, contract, position, avgCost):
                    inner.positions.append({
                        "symbol": contract.symbol,
                        "pos": position,
                        "avg_cost": f"{avgCost:.4f}",
                        "pnl": "N/A",
                    })

                def positionEnd(inner):
                    inner._pos_done.set()

            self._impl = _Impl()
        except Exception as exc:
            raise RuntimeError(f"ibapi not available: {exc}") from exc

    def connect_and_run(self, host: str = "127.0.0.1", port: int = 7497) -> None:
        self._impl.connect(host, port, clientId=99)
        t = threading.Thread(target=self._impl.run, daemon=True)
        t.start()

    def wait_for_ready(self, timeout: float = 5.0) -> bool:
        return self._impl._ready.wait(timeout=timeout)

    def fetch_account_summary(self, timeout: float = 8.0) -> dict[str, str]:
        tags = "NetLiquidation,TotalCashValue,DailyPnL,UnrealizedPnL"
        self._impl.reqAccountSummary(1, "All", tags)
        self._impl._acct_done.wait(timeout=timeout)
        return self._impl.summary

    def fetch_positions(self, timeout: float = 8.0) -> list[dict]:
        self._impl.reqPositions()
        self._impl._pos_done.wait(timeout=timeout)
        return self._impl.positions

    def disconnect(self) -> None:
        try:
            self._impl.disconnect()
        except Exception:
            pass
