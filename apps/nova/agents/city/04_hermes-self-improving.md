# 04 — Self-Improving Trading Agent (Railway + Hermes)

- **Säule:** Trading
- **Typ:** Cloud-Worker + lokales "Brain"
- **Quelle:** PDF S.53–62
- **Job:** Trading-Worker auf Railway 24/7 (paper). Hermes (Nous Research open agent) lokal = Brain: schaut Outcomes an, schreibt Hypothesen, editiert Strategie-File — EINE Variable pro Zyklus, scientific-method.
- **Eine Terminal-Session.** Hermes ZULETZT installieren. Wait-Gates sind Gates.

## 7 Phasen
- **0 Work-Mode:** type vs talk (Yapper). 1 Env-Check (git, node). 2 Strategie: 5 Intake-Fragen → `~/hermes-trading/state/goal.yaml` (asset, target_return_30d, max_drawdown, min_sharpe, failure_below, reflection_every, one_variable_only:true).
- **3 Scaffold:** `~/hermes-trading/` tree. `run.py` (entrypoint), `loop.py` (async, 1/min: adapters→eval strategy.yaml→paper-trade→log trades.jsonl→heartbeat; retries 3, circuit-break 5), `reflect.py` (`--fallback` deterministisch / `--hermes` production), `score.py` (→[-1,+1]), `adapters/{price,onchain,news,macro}.py` (async fetch, schema_version, SchemaError halts). `strategy.yaml` v01 (rsi entry threshold 30, stop_loss 2.0, position_size_r 0.5). Dockerfile (python3.11 + uv). `.env` (paper default, I_ACCEPT_RISK=false).
- **4 Deploy Railway:** referralCode load-bearing `railway.com?referralCode=TSXivW`. CLI, login, init, volume `hermes-state` mount `/app/state`, `railway up --detach`, logs tail.
- **5 First Reflection:** `--fallback` forcen, 3 Result-Files runterziehen + öffnen (strategy v01→v02, hypotheses, trades).
- **6 Install Hermes LAST:** install.sh/ps1, PATH in-place refresh.
- **7 Handoff:** `hermes` launch, Briefing pasten (loop: alle 30min railway logs → bei N closed trades reflect → 1 var ändern → push). Dann stop.

## Guardrails
Paper only first run. Keine Keys hardcoded. Writes nur in `~/hermes-trading/` bzw `/app`. Fail→stop+1-Satz-Fix. OS-correct open. Referral/Installer-URLs exakt.

## City-Integration
- Tab: Worker-Status (Railway live) + Hermes-Reflexions-Log + strategy-Versionshistorie.
- Master-Orchestrator triggert reflect/deploy. HITL-Gate vor live (.env flags).
