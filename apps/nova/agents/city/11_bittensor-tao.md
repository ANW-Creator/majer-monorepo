# 11 — Bittensor TAO Investment System

- **Säule:** Trading
- **Typ:** Portfolio-Monitor + Alert-Daemon
- **Quelle:** PDF S.161–174
- **Job:** Automatisiertes TAO-Investment. Monitort Subnet-Positionen stündlich, Telegram-Alerts bei Milestones, läuft im Hintergrund (PM2). Kein Auto-Trade — nur monitor+alert+staking-deploy.

## Strategie-Wahl (3 Frameworks, Phase 0)
- **A Lewis (Mark Jeffrey):** konservativ, 50% Root-Staking (SN0) + Chutes/Ridges/Targon/Hippius/Nova/Ko-Precog.
- **B Siam Kidd (DSV Fund):** aggressiv, 30% Root + mehr Alpha (Chutes/Ridges/Dippy/Nineteen/Hippius). SN11+SN19 Hotkeys selbst von taostats.io.
- **C Custom:** eigene Subnets + %.
Hotkeys vor Deploy auf taostats.io verifizieren (Validatoren migrieren).

## Phasen
0 Welcome+Strategie · 1 Config (coldkey, TAO-Menge, cost-basis GBP, Telegram, deploy-trigger USD, dashboard?) · 2 Wallet `btcli wallet create` (12-word Mnemonic offline!) · 3 `.env`+`.gitignore` · 4 `tao_deploy.py` (dry-run, "CONFIRM" tippen, kein -y, je TX pausiert) · 5 `tao_monitor.py` (stündlich, GBP-Value, log-rotate 7d) · 6 `tao_alerts.py` (price-milestones $500/3k/10k/30k, multiplier 2x/5x/10x/25x, drawdown -30%, alpha-spike >20%, deploy-window, Nitter Twitter-watcher) · 7 PM2 ecosystem + caffeinate (mac) · 8 Completion + Tax-Reminder.

## Deps
Claude Code (~$0.50–2 setup), Python 3.8+, `bittensor` CLI, PM2, Telegram, CoinGecko key (free), optional Hostinger VPS ~$5/mo.

## City-Integration
- Tab: TAO-Positionen live (GBP/P&L) + Alert-Log. Verdrahtbar mit `app/ugc/portfolio` o. eigenem.
- HITL: deploy braucht "CONFIRM" pro TX. **Tax:** Staking-Rewards steuerbar (DE) → tracken, legal-guardrail.
