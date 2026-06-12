# 05 — Markov Regime Method (Hedge-Fund-Skill)

- **Säule:** Trading
- **Typ:** Claude-Code-Skill + optional PineScript-Visualisierung
- **Quelle:** PDF S.62–83 (Roan @RohOnChain framework; Lewis install)
- **Job:** Observable Markov-Regime-Modell für jeden Ticker. 3×3 Transition-Matrix aus 20-Tage-Rolling-Return-Label (Bull/Bear/Sideways), n-step Forecast via Matrix-Power, Stationary-Distribution, Walk-Forward-Backtest (Sharpe + Max-DD, no lookahead). Optional HMM (hmmlearn Baum-Welch+Viterbi).
- **Status:** Skill bereits lokal vorhanden (`markov-hedge-fund-method` + `markov-2-hedge-fund-method` corrected). Nicht neu bauen — referenzieren.

## Install (falls neu)
`~/.claude/skills/markov-hedge-fund-method/`. uv-managed venv Python 3.12 + yfinance/numpy/pandas/scikit-learn (+ hmmlearn optional, graceful degrade Windows ohne MSVC). Idempotent (Backup bei re-install). First run SPY 10y printet Matrix + Stationary + Walk-Forward.

## Module
`regime.py` (label_regimes, build_transition_matrix MLE, stationary_distribution, n_step_forecast, signal_from_matrix = P(Bull)-P(Bear), walk_forward_backtest min_train 252) · `hmm_extension.py` (lazy import) · `run.py` (CLI `--ticker --years --window --threshold --no-hmm`).

## Run
`uv run python -m markov_hedge_fund_method.run --ticker SPY --years 10 --window 20`. NL: "run markov on AAPL".

## PineScript-Companion (S.73–82)
v5 Indikator "Markov Regime — Bull/Bear/Sideways": Ribbon + Transition-Matrix-Table + Stationary-Table on-chart. 3×3 matmul unrolled. Palette desaturiert.

## City-Integration
- Liefert Regime-Tag für andere Trading-Bürger (Hermes Step3 nutzt diesen Skill zum Regime-Tagging). Stadt-weiter "Markt-Regime"-Indikator den der Master-Orchestrator broadcastet.
