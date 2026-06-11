"""
Nova-EA Python Signal Engine.

Replaces TradingView Pine Script as the signal generation layer.
No TradingView Pro+ subscription required.

Architecture:
  data_feed.py      — yfinance + MT5 tick data (dual feed)
  indicators.py     — ATR, RVol, EMA, Swing H/L
  bias_detector.py  — Phase I: 4H/1H/15m 2/3 majority voting
  liquidity_map.py  — Phase II: PDH/PDL/ASH/ASL sweep detection
  entry_engine.py   — Phase III-IV: CHoCH + FVG + Engulfing entry
  markov_filter.py  — Markov-Regime confidence gate
  scheduler.py      — Run every 5min during Killzones, pause otherwise
"""
