# 08 — Zero Human Trading Firm (Paperclip, 6 Agenten)

- **Säule:** Trading
- **Typ:** komplette Agenten-Firma (CEO + 5 Specialists)
- **Quelle:** PDF S.96–135 (Mac/Windows/Linux Varianten)
- **Heinrich-Zitat:** "trading agent team, welches quasi mein team nochmal doppelt (3-fach), alle bekommen sub-recherchen und interagieren ALLE."
- **Stack:** Paperclip (MIT, port **3100**) + Claude Code + TradingView-MCP.

## Die 6 Bürger (je eigene AGENTS.md/soul)
| Agent | Rolle | Mandat |
|---|---|---|
| **CEO** | direkter Report an Heinrich (Board) | delegiert, reviewt, weekly board-brief. Macht NIE Specialist-Arbeit. |
| **Research** | scannt YT/arXiv/TradingView-ideas/Reddit nightly | scored novelty/feasibility/edge → Research-Brief |
| **Backtest** | testet jede Idee, loggt forever (institutional memory) | TV-MCP `data_get_ohlcv`, Sharpe/DD/winrate, NIE löschen |
| **Risk Mgmt** | Gatekeeper, letzter Check vor live | Sharpe>X, DD<Y, 6mo backtest, 30d paper, Board-approval. Nur Board ändert thresholds. |
| **Execution** | platziert Trades (paper default) | live nur bei "activate live money trading". Error→revert paper. |
| **Cost Optimizer** | Token-Spend weekly | Haiku-Routing, prompt-trim. NIE Risk/Execution-Logging kürzen. |

## Setup (9 Phasen)
0 Voice · 1 Env (node,git) · 2 Intake 5 Fragen (firm/goals/strategy/team/risk) · 3 Anthropic key (env, secret) · 4 `npx paperclipai onboard` (org=firm) port 3100 · 5 Firm-Dir `~/<slug>/` (agents/strategies/logs/memory/config + `risk-thresholds.json` = Gesetz, nur Board) · 6 TV-MCP · 7 Agenten via Paperclip-API (node script, adapterConfig dangerouslySkipPermissions+cwd, AGENTS.md instructions mit echten Agent-IDs, CEO-Delegation curl-commands) · 8 Open Paperclip · 9 Verify (skipPermissions+cwd) + Handoff.

## Delegation-Mechanik
CEO: checkout task → create child issue (assigneeAgentId) → **comment @Specialist um zu wecken** (assignment allein weckt nicht) → patch own task. Specialists: checkout → arbeiten → patch done + comment @CEO.

## Regeln
Paper default. risk-thresholds.json = Gesetz (nur Heinrich). CEO darf live NICHT autorisieren. "Fix strategy, not thresholds."

## City-Integration
- Paperclip läuft auf 3100, nova auf 3002 → nova-Tab embedded/iframe oder API-Proxy zu Paperclip-org-chart. Live sehen welcher Agent grad was macht.
- Heinrich-Idee "doppelt/3-fach": mehrere Firmen-Instanzen (verschiedene Strategien/Assets), alle teilen Research, interagieren via Master-Orchestrator. **Vollständig getrennt von Verein/Commercial.**
