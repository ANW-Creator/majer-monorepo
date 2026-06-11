"""
Markov Regime Confidence Gate.

Runs the markov-hedge-fund-method skill and returns a confidence multiplier:
  Bull regime + bullish bias  → confidence 1.0 (trade allowed)
  Bear regime + bearish bias  → confidence 1.0 (trade allowed)
  Sideways regime             → confidence 0.5 (half size allowed)
  Regime contradicts bias     → confidence 0.0 (trade blocked)

Used as a pre-trade gate in entry_engine.py.
"""

from __future__ import annotations

import logging
import subprocess
import sys
from pathlib import Path
from typing import Literal

logger = logging.getLogger(__name__)

_SKILL_DIR = Path.home() / ".claude" / "skills" / "markov-hedge-fund-method"
_VENV_PYTHON = _SKILL_DIR / ".venv" / "bin" / "python"

Regime = Literal["bull", "bear", "sideways", "unknown"]


def get_regime(ticker: str = "GLD") -> Regime:
    """
    Run the Markov model and return the dominant current regime.
    Uses stationary distribution to determine the long-run most likely regime.
    Falls back to "unknown" on error — which defaults to confidence 1.0 (neutral).
    """
    if not _VENV_PYTHON.exists():
        logger.warning("Markov skill not installed — defaulting to neutral")
        return "unknown"

    try:
        result = subprocess.run(
            [str(_VENV_PYTHON), "-m", "markov_hedge_fund_method.run",
             "--ticker", ticker, "--years", "3", "--no-hmm"],
            cwd=str(_SKILL_DIR),
            capture_output=True,
            text=True,
            timeout=90,
        )
        return _parse_regime(result.stdout)
    except Exception as exc:
        logger.warning("Markov filter error: %s", exc)
        return "unknown"


def regime_confidence(regime: Regime, bias: str) -> float:
    """
    Map (regime, bias) pair to a confidence multiplier for position sizing.

    bias: "bullish" | "bearish" | "neutral"
    Returns: 0.0 (block trade) | 0.5 (half size) | 1.0 (full size)
    """
    if regime == "unknown":
        return 1.0  # Fail-neutral per HARD_RULE #6

    if regime == "sideways":
        return 0.5

    if (regime == "bull" and bias == "bullish") or (regime == "bear" and bias == "bearish"):
        return 1.0

    if (regime == "bull" and bias == "bearish") or (regime == "bear" and bias == "bullish"):
        return 0.0  # Direct contradiction

    return 1.0


def _parse_regime(output: str) -> Regime:
    """Extract dominant regime from stationary distribution output."""
    max_pct = 0.0
    dominant: Regime = "unknown"

    for line in output.splitlines():
        line_lower = line.lower()
        for name, key in [("bull", "bull"), ("bear", "bear"), ("sideways", "sideways")]:
            if name in line_lower and "%" in line:
                try:
                    pct_str = [t for t in line.split() if "%" in t][0]
                    pct = float(pct_str.replace("%", ""))
                    if pct > max_pct:
                        max_pct = pct
                        dominant = key  # type: ignore[assignment]
                except (ValueError, IndexError):
                    pass

    return dominant
