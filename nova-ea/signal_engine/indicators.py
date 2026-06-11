"""
Technical indicators for the signal engine.

All functions take a pandas DataFrame with columns [open, high, low, close, volume]
and return a Series or scalar.
"""

from __future__ import annotations

import numpy as np
import pandas as pd


def atr(df: pd.DataFrame, period: int = 14) -> pd.Series:
    """Average True Range."""
    high, low, prev_close = df["high"], df["low"], df["close"].shift(1)
    tr = pd.concat([
        high - low,
        (high - prev_close).abs(),
        (low - prev_close).abs(),
    ], axis=1).max(axis=1)
    return tr.ewm(alpha=1 / period, min_periods=period, adjust=False).mean()


def relative_volume(df: pd.DataFrame, lookback: int = 10) -> pd.Series:
    """
    Relative volume: current volume / average of last N candles.
    RVol ≥ 1.5 is the sweep validation threshold.
    """
    avg = df["volume"].rolling(lookback).mean().shift(1)
    return df["volume"] / avg.replace(0, np.nan)


def ema(df: pd.DataFrame, period: int = 21) -> pd.Series:
    return df["close"].ewm(span=period, adjust=False).mean()


def swing_high(df: pd.DataFrame, left: int = 3, right: int = 3) -> pd.Series:
    """
    Mark candles that are swing highs (local maxima).
    Returns Boolean Series, True where a swing high is confirmed.
    Only confirmed once `right` candles to the right have closed lower.
    """
    highs = df["high"]
    result = pd.Series(False, index=df.index)
    for i in range(left, len(df) - right):
        window_high = highs.iloc[i]
        left_ok = all(highs.iloc[i - j] < window_high for j in range(1, left + 1))
        right_ok = all(highs.iloc[i + j] < window_high for j in range(1, right + 1))
        if left_ok and right_ok:
            result.iloc[i] = True
    return result


def swing_low(df: pd.DataFrame, left: int = 3, right: int = 3) -> pd.Series:
    """Mark candles that are swing lows (local minima)."""
    lows = df["low"]
    result = pd.Series(False, index=df.index)
    for i in range(left, len(df) - right):
        window_low = lows.iloc[i]
        left_ok = all(lows.iloc[i - j] > window_low for j in range(1, left + 1))
        right_ok = all(lows.iloc[i + j] > window_low for j in range(1, right + 1))
        if left_ok and right_ok:
            result.iloc[i] = True
    return result


def last_swing_high(df: pd.DataFrame, left: int = 3, right: int = 3) -> float | None:
    """Return the price of the last confirmed swing high."""
    sh = swing_high(df, left, right)
    idx = sh[sh].index
    if len(idx) == 0:
        return None
    return float(df.loc[idx[-1], "high"])


def last_swing_low(df: pd.DataFrame, left: int = 3, right: int = 3) -> float | None:
    """Return the price of the last confirmed swing low."""
    sl = swing_low(df, left, right)
    idx = sl[sl].index
    if len(idx) == 0:
        return None
    return float(df.loc[idx[-1], "low"])


def candle_body(df: pd.DataFrame) -> pd.Series:
    return (df["close"] - df["open"]).abs()


def candle_range(df: pd.DataFrame) -> pd.Series:
    return df["high"] - df["low"]


def wick_ratio(df: pd.DataFrame) -> pd.Series:
    """Wick-to-range ratio. Low = Marubozu (< 0.25 = CHoCH valid body)."""
    rng = candle_range(df).replace(0, np.nan)
    body = candle_body(df)
    return 1 - (body / rng)
