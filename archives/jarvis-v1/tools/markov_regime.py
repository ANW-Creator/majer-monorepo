"""
Markov regime tool for Jarvis.

Runs the installed markov-hedge-fund-method skill for a given ticker and returns
the current regime (Bull/Bear/Sideways), transition matrix, and stationary distribution.
"""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

_SKILL_DIR = Path.home() / ".claude" / "skills" / "markov-hedge-fund-method"
_VENV_PYTHON = _SKILL_DIR / ".venv" / "bin" / "python"


def get_markov_regime(ticker: str = "SPY", years: int = 3) -> str:
    """
    Run the Markov regime model for the given ticker and return a summary.

    Uses the markov-hedge-fund-method skill (already installed).
    Defaults to SPY as a broad market regime proxy.
    For Gold bias use 'GLD', for specific equity use e.g. 'AAPL'.
    """
    if not _VENV_PYTHON.exists():
        return (
            f"Markov skill not found at {_SKILL_DIR}. "
            "Run: cd ~/.claude/skills/markov-hedge-fund-method && uv sync"
        )

    try:
        result = subprocess.run(
            [
                str(_VENV_PYTHON),
                "-m",
                "markov_hedge_fund_method.run",
                "--ticker", ticker.upper(),
                "--years", str(years),
                "--no-hmm",
            ],
            cwd=str(_SKILL_DIR),
            capture_output=True,
            text=True,
            timeout=120,
        )
    except subprocess.TimeoutExpired:
        return f"Markov model timed out for {ticker}. Yahoo Finance may be slow — try again."
    except Exception as exc:
        return f"Markov model error: {exc}"

    output = result.stdout + result.stderr
    if result.returncode != 0 and not result.stdout:
        return f"Markov model failed for {ticker}: {result.stderr[:300]}"

    return _parse_output(output, ticker)


def _parse_output(raw: str, ticker: str) -> str:
    """Extract the key metrics from the CLI output and return a concise summary."""
    lines = raw.splitlines()

    regime_line = ""
    sharpe_line = ""
    dd_line = ""
    stationary: list[str] = []
    in_stationary = False

    for line in lines:
        if "Stationary distribution" in line:
            in_stationary = True
            continue
        if in_stationary:
            if line.strip().startswith(("Bull", "Bear", "Sideways")):
                stationary.append(line.strip())
            else:
                in_stationary = False
        if "Sharpe" in line and "walk-forward" in line.lower():
            sharpe_line = line.strip()
        if "Max drawdown" in line:
            dd_line = line.strip()

    if not stationary:
        return f"Markov model completed for {ticker} but output could not be parsed.\n\n{raw[-800:]}"

    summary_lines = [f"Markov Regime Analysis — {ticker.upper()}"]
    summary_lines.append("")
    summary_lines.append("Long-run regime distribution:")
    summary_lines.extend(f"  {s}" for s in stationary)
    if sharpe_line:
        summary_lines.append("")
        summary_lines.append(sharpe_line)
    if dd_line:
        summary_lines.append(dd_line)

    return "\n".join(summary_lines)
