"""
Data feed: provides OHLCV data from yfinance (primary) or MT5 (when available).

Usage:
    from signal_engine.data_feed import get_candles
    df = get_candles("XAUUSD", timeframe="5m", bars=200)
"""

from __future__ import annotations

import logging
from datetime import datetime, timezone, timedelta
from typing import Literal

import pandas as pd

logger = logging.getLogger(__name__)

Timeframe = Literal["1m", "5m", "15m", "1h", "4h", "1d"]

# yfinance interval strings
_YF_INTERVAL: dict[str, str] = {
    "1m": "1m",
    "5m": "5m",
    "15m": "15m",
    "1h": "1h",
    "4h": "4h",  # Not native in yf — will be resampled from 1h
    "1d": "1d",
}

# yfinance period for each interval (to get ~300 bars)
_YF_PERIOD: dict[str, str] = {
    "1m": "5d",
    "5m": "30d",
    "15m": "60d",
    "1h": "180d",
    "4h": "365d",
    "1d": "5y",
}

# MT5 to yfinance symbol mapping (Gold spot)
_SYMBOL_MAP: dict[str, str] = {
    "XAUUSD": "GC=F",   # Gold futures (closest to spot)
    "EURUSD": "EURUSD=X",
    "GBPUSD": "GBPUSD=X",
    "BTCUSD": "BTC-USD",
    "SPY": "SPY",
    "GLD": "GLD",
}


def get_candles(
    symbol: str,
    timeframe: Timeframe = "5m",
    bars: int = 300,
    source: Literal["yfinance", "mt5", "auto"] = "auto",
) -> pd.DataFrame:
    """
    Return OHLCV DataFrame for the given symbol and timeframe.

    Columns: open, high, low, close, volume (lowercase)
    Index: DatetimeIndex (UTC)

    Falls back: MT5 → yfinance → empty DataFrame
    """
    if source in ("mt5", "auto"):
        df = _fetch_mt5(symbol, timeframe, bars)
        if df is not None and not df.empty:
            return df

    if source in ("yfinance", "auto"):
        df = _fetch_yfinance(symbol, timeframe, bars)
        if df is not None and not df.empty:
            return df

    logger.error("All data sources failed for %s %s", symbol, timeframe)
    return pd.DataFrame(columns=["open", "high", "low", "close", "volume"])


def _fetch_mt5(symbol: str, timeframe: Timeframe, bars: int) -> pd.DataFrame | None:
    try:
        import MetaTrader5 as mt5

        _tf_map = {
            "1m": mt5.TIMEFRAME_M1,
            "5m": mt5.TIMEFRAME_M5,
            "15m": mt5.TIMEFRAME_M15,
            "1h": mt5.TIMEFRAME_H1,
            "4h": mt5.TIMEFRAME_H4,
            "1d": mt5.TIMEFRAME_D1,
        }
        if not mt5.initialize():
            return None

        rates = mt5.copy_rates_from_pos(symbol, _tf_map[timeframe], 0, bars)
        if rates is None or len(rates) == 0:
            return None

        df = pd.DataFrame(rates)
        df["time"] = pd.to_datetime(df["time"], unit="s", utc=True)
        df = df.set_index("time").rename(columns={
            "open": "open", "high": "high", "low": "low",
            "close": "close", "tick_volume": "volume",
        })
        return df[["open", "high", "low", "close", "volume"]]
    except ImportError:
        return None
    except Exception as exc:
        logger.warning("MT5 fetch failed: %s", exc)
        return None


def _fetch_yfinance(symbol: str, timeframe: Timeframe, bars: int) -> pd.DataFrame | None:
    try:
        import yfinance as yf

        yf_symbol = _SYMBOL_MAP.get(symbol, symbol)
        interval = _YF_INTERVAL.get(timeframe, timeframe)
        period = _YF_PERIOD.get(timeframe, "60d")

        if timeframe == "4h":
            # Resample 1h → 4h
            df_1h = _fetch_yfinance(symbol, "1h", bars * 4)
            if df_1h is None or df_1h.empty:
                return None
            df = df_1h.resample("4h").agg({
                "open": "first", "high": "max", "low": "min",
                "close": "last", "volume": "sum",
            }).dropna()
            return df.tail(bars)

        df = yf.download(
            yf_symbol,
            period=period,
            interval=interval,
            progress=False,
            auto_adjust=True,
        )
        if df.empty:
            return None

        if isinstance(df.columns, pd.MultiIndex):
            df.columns = df.columns.get_level_values(0)

        df.columns = [c.lower() for c in df.columns]
        df.index = pd.to_datetime(df.index, utc=True)
        df = df[["open", "high", "low", "close", "volume"]].dropna()
        return df.tail(bars)

    except Exception as exc:
        logger.warning("yfinance fetch failed for %s: %s", symbol, exc)
        return None
