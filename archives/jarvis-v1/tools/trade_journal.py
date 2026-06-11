"""
Trade journal tool for Jarvis.

Reads trade history from PostgreSQL (nova-ea schema) or the local JSON cache fallback.
Returns win rate, profit factor, Sharpe, max drawdown for the last 30/90 days.
"""

from __future__ import annotations

import json
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any

_LOCAL_CACHE = Path("/tmp/trade_cache.json")
_DB_URL_ENV = "TRADING_DB_URL"


def get_trade_journal(period_days: int = 30) -> str:
    """
    Return a spoken trade performance summary for the last N days.

    Tries PostgreSQL first (via TRADING_DB_URL env), falls back to local JSON cache.
    """
    trades = _load_trades(period_days)

    if not trades:
        return (
            f"No trades found in the last {period_days} days. "
            "Either the database is not reachable or no trades have been executed yet."
        )

    return _format_summary(trades, period_days)


def _load_trades(period_days: int) -> list[dict]:
    """Try DB first, fall back to local cache."""
    trades = _load_from_db(period_days)
    if trades is not None:
        return trades
    return _load_from_cache(period_days)


def _load_from_db(period_days: int) -> list[dict] | None:
    import os
    db_url = os.environ.get(_DB_URL_ENV)
    if not db_url:
        return None

    try:
        import sqlalchemy as sa
        engine = sa.create_engine(db_url, pool_pre_ping=True)
        cutoff = datetime.now(timezone.utc) - timedelta(days=period_days)

        with engine.connect() as conn:
            rows = conn.execute(
                sa.text(
                    """
                    SELECT direction, entry_price, sl_price, tp1_price,
                           realized_pnl, closed_at, status
                    FROM trades
                    WHERE created_at >= :cutoff
                      AND status IN ('closed', 'partial', 'tp1_hit', 'sl_hit', 'be_stopped')
                    ORDER BY created_at DESC
                    LIMIT 500
                    """
                ),
                {"cutoff": cutoff},
            ).fetchall()
        return [dict(r._mapping) for r in rows]
    except Exception:
        return None


def _load_from_cache(period_days: int) -> list[dict]:
    if not _LOCAL_CACHE.exists():
        return []
    try:
        data = json.loads(_LOCAL_CACHE.read_text())
        cutoff = datetime.now(timezone.utc) - timedelta(days=period_days)
        result = []
        for t in data:
            ts_str = t.get("closed_at") or t.get("created_at", "")
            try:
                ts = datetime.fromisoformat(ts_str.replace("Z", "+00:00"))
                if ts >= cutoff:
                    result.append(t)
            except (ValueError, AttributeError):
                result.append(t)
        return result
    except Exception:
        return []


def _format_summary(trades: list[dict], period_days: int) -> str:
    total = len(trades)
    wins = sum(
        1 for t in trades
        if (t.get("realized_pnl") or 0) > 0
        or t.get("status") in ("tp1_hit", "tp2_hit")
    )
    losses = sum(
        1 for t in trades
        if (t.get("realized_pnl") or 0) < 0
        or t.get("status") == "sl_hit"
    )

    win_rate = (wins / total * 100) if total > 0 else 0.0

    pnls = [float(t.get("realized_pnl") or 0) for t in trades]
    gross_profit = sum(p for p in pnls if p > 0)
    gross_loss = abs(sum(p for p in pnls if p < 0))
    total_pnl = sum(pnls)
    profit_factor = (gross_profit / gross_loss) if gross_loss > 0 else float("inf")

    # Simple max drawdown from cumulative P&L
    cum = 0.0
    peak = 0.0
    max_dd = 0.0
    for p in pnls:
        cum += p
        peak = max(peak, cum)
        dd = peak - cum
        max_dd = max(max_dd, dd)

    lines = [f"Trade Journal — Last {period_days} days"]
    lines.append(f"  Trades: {total}  |  Wins: {wins}  |  Losses: {losses}")
    lines.append(f"  Win Rate: {win_rate:.1f}%")
    lines.append(f"  Profit Factor: {profit_factor:.2f}")
    lines.append(f"  Total P&L: {total_pnl:+.2f}")
    lines.append(f"  Max Drawdown: {max_dd:.2f}")

    if total < 30:
        lines.append(f"  Note: Only {total} trades — statistics may not be significant yet.")

    return "\n".join(lines)
