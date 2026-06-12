# 01 — Insider Routines

- **Säule:** Trading
- **Typ:** 7-Agent-Suite (5 Scouts + 1 Consensus + 1 Dispatcher)
- **Quelle:** PDF S.1–28 (Lewis Jackson "Insider onboarding agent")
- **Kern-Regel:** "NEVER TELL — ALWAYS DO." Onboarding-Agent öffnet selbst Files/URLs/Configs. Nutzer nur: Credentials pasten, bestätigen, zuschauen.
- **NIE Trades platzieren** — nur informieren. HITL bleibt.

## Architektur
- Jeder Agent = kleines Python-Script. Scouts callen Claude via Anthropic SDK + Scout-Prompt → strukturierte Signale → SQLite. Sophie+Ross = reine lokale Logik (keine Claude-Calls).
- State: SQLite `~/insider-routines/.state/state.db`, tables `signals` + `consensus`.
- Schedules: echte OS-Cron (launchd mac / crontab linux / Task Scheduler win).
- Delivery: Gmail SMTP via App-Passwort (required) + Telegram (optional).
- Idempotent re-install.

## Die Bürger
### Scouts (eigene soul je Scout)
| Agent | liest | schedule | direction |
|---|---|---|---|
| **Eddie** | SEC Form 4 Insider-Buys ≥ $100k (Code P, C-Suite) | täglich 06:00 | BULLISH |
| **Maggie** | 13F: Berkshire/Bridgewater/Renaissance/Citadel/Two Sigma | So 19:00 | BULLISH/BEARISH |
| **Frank** | Fed-Speeches + FOMC, hawkish/dovish | Mo 08:00 | dovish→BULLISH |
| **Maya** | On-chain Whale-Moves WBTC/WETH/USDC/USDT ≥ $5M (Haiku-Model) | alle 6h | accum→BULLISH |
| **Janet** | Portfolio-Drift vs Target (>5pp) aus 2 JSON-Configs | täglich 17:00 | over→BEARISH |

### Consensus
- **Sophie** — liest rollendes 7-Tage-Fenster. Feuert CONSENSUS wenn ≥3 Scouts gleicher ticker+direction. Alle 30 min. ENV: `SOPHIE_MIN_AGREE=3`, `SOPHIE_WINDOW_DAYS=7`.

### Dispatcher
- **Ross** — bei Sophie-Fire: Gmail (immer) + Telegram (optional). Markiert dispatched. Alle 30 min. **NIE Trades.**

## Files (17 Blöcke im Original)
`agents/common.py` (Foundation: get_claude, run_scout, read_window, record_signal/consensus, send_email/telegram, log, render_consensus) · `agents/{eddie,maggie,frank,maya,janet,sophie,ross}.py` · `install/{schedule,uninstall}_{mac.sh,linux.sh,windows.ps1}` · `config/.env.example` · `config/portfolio_{target,current}.example.json`

## Config/Deps
- `ANTHROPIC_API_KEY`, `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `GMAIL_TO?`, `TELEGRAM_BOT_TOKEN?`, `TELEGRAM_CHAT_ID?`
- Models (overridable): Sonnet 4.5 scouts, Haiku 4.5 fast, Opus 4.7 deep.
- pip: `anthropic python-dotenv` (PEP668 → `--user --break-system-packages`).

## City-Integration
- Tab in nova: live Scout-Signale + Consensus-Feed. Visualisierung welcher Scout grad läuft.
- Sub-Angestellte: jeder Scout könnte eigene Datenquellen-Sub-Agenten bekommen.
- Trennung: rein Trading-Säule. Gmail/Telegram getrennt von Verein/Commercial.
