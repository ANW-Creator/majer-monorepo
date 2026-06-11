"""
Phase I: Directional Bias Detector.

Implements the 2/3 majority voting across 4H, 1H, 15m timeframes.
Also computes the Discount/Premium zone filter.

L&M Strategy Rule:
  - Bullish on TF  = last close > last confirmed swing high
  - Bearish on TF  = last close < last confirmed swing low
  - Bullish Bias   = ≥ 2/3 timeframes bullish
  - Bearish Bias   = ≥ 2/3 timeframes bearish
  - Long only in Discount (below 4H range midpoint)
  - Short only in Premium (above 4H range midpoint)
"""

from __future__ import annotations

import logging
from dataclasses import dataclass
from typing import Literal

import pandas as pd

from .data_feed import get_candles
from .indicators import last_swing_high, last_swing_low

logger = logging.getLogger(__name__)

Bias = Literal["bullish", "bearish", "neutral"]
Zone = Literal["discount", "premium", "equilibrium"]


@dataclass
class BiasResult:
    bias: Bias
    zone: Zone
    votes: dict[str, Bias]
    swing_high_4h: float | None
    swing_low_4h: float | None
    midpoint_4h: float | None
    current_price: float | None
    trade_allowed: bool


def detect_bias(symbol: str) -> BiasResult:
    """
    Run the 2/3 bias vote for symbol across 4H / 1H / 15m.
    Returns BiasResult with trade_allowed flag.
    """
    timeframes = {"4h": 100, "1h": 150, "15m": 200}
    dfs: dict[str, pd.DataFrame] = {}

    for tf, bars in timeframes.items():
        df = get_candles(symbol, timeframe=tf, bars=bars)  # type: ignore[arg-type]
        if df.empty or len(df) < 10:
            logger.warning("Insufficient data for %s %s", symbol, tf)
            return _neutral_result()
        dfs[tf] = df

    votes: dict[str, Bias] = {}
    for tf, df in dfs.items():
        votes[tf] = _single_tf_bias(df)

    bullish_count = sum(1 for v in votes.values() if v == "bullish")
    bearish_count = sum(1 for v in votes.values() if v == "bearish")

    if bullish_count >= 2:
        bias: Bias = "bullish"
    elif bearish_count >= 2:
        bias = "bearish"
    else:
        bias = "neutral"

    # Discount/Premium from 4H range
    df_4h = dfs["4h"]
    sh_4h = last_swing_high(df_4h)
    sl_4h = last_swing_low(df_4h)
    current = float(df_4h["close"].iloc[-1])
    midpoint: float | None = None
    zone: Zone = "equilibrium"

    if sh_4h is not None and sl_4h is not None and sh_4h > sl_4h:
        midpoint = (sh_4h + sl_4h) / 2
        if current < midpoint:
            zone = "discount"
        elif current > midpoint:
            zone = "premium"

    # Trade is only allowed when bias and zone align
    trade_allowed = (
        (bias == "bullish" and zone == "discount")
        or (bias == "bearish" and zone == "premium")
    )

    return BiasResult(
        bias=bias,
        zone=zone,
        votes=votes,
        swing_high_4h=sh_4h,
        swing_low_4h=sl_4h,
        midpoint_4h=midpoint,
        current_price=current,
        trade_allowed=trade_allowed,
    )


def _single_tf_bias(df: pd.DataFrame) -> Bias:
    close = float(df["close"].iloc[-1])
    sh = last_swing_high(df)
    sl = last_swing_low(df)
    if sh is not None and close > sh:
        return "bullish"
    if sl is not None and close < sl:
        return "bearish"
    return "neutral"


def _neutral_result() -> BiasResult:
    return BiasResult(
        bias="neutral",
        zone="equilibrium",
        votes={},
        swing_high_4h=None,
        swing_low_4h=None,
        midpoint_4h=None,
        current_price=None,
        trade_allowed=False,
    )
