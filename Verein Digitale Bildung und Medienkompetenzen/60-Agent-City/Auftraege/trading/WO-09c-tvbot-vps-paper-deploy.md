---
wo_id: WO-09c
titel: TradingView Bot — Hostinger VPS Deploy (Paper-Mode, Cron)
pillar: trading
model: sonnet
hitl: approve
risk: none
status: offen
quelle: apps/nova/agents/city/09_tradingview-bot.md
---

# WO-09c: TradingView Bot — VPS Deploy (Paper-Mode, Cron)

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/09_tradingview-bot.md` — Manifest (Step 5, Cron-Specs, VPS-Deploy, PAPER_TRADING=true)

## Auftrag
Deploye den TradingView-Bot auf dem Hostinger-VPS im Paper-Mode. Der Bot laeuft als Cron-Job und logt alle Trades nach `trades.csv`. Kein Live-Trading in diesem Schritt — PAPER_TRADING muss true sein.

Voraussetzung: WO-09a und WO-09b abgeschlossen. VPS-SSH-Zugang vorhanden.

## Schritte

### 1. VPS-Transfer
```bash
# Repo auf VPS kopieren (ohne .env — separate uebertragung)
rsync -av --exclude='.env' --exclude='node_modules' \
  ~/tradingview-bot/ user@<vps-ip>:~/tradingview-bot/

# node_modules auf VPS installieren
ssh user@<vps-ip> "cd ~/tradingview-bot && npm install"
```

### 2. .env auf VPS setzen (Heinrich manuell)
Anleitung: Heinrich traegt API-Keys direkt auf VPS ein:
```bash
ssh user@<vps-ip> "nano ~/tradingview-bot/.env"
```
Checkliste fuer VPS .env:
- [ ] `PAPER_TRADING=true` (PFLICHT)
- [ ] API-Keys eingetragen
- [ ] `PORTFOLIO_VALUE_USD`, `MAX_TRADE_SIZE_USD`, `MAX_TRADES_PER_DAY` gesetzt

### 3. TradingView-MCP auf VPS
Da VPS kein Desktop hat: Cloud-Modus verwenden (Binance free market API, kein TV-Desktop noetig).
Pruefe ob `tv_health_check` im Cloud-Modus laeuft.

### 4. Cron-Jobs einrichten
```bash
ssh user@<vps-ip> "crontab -e"
```
Eintragen:
```
# TradingView Bot — Paper Mode
0 */4 * * * cd ~/tradingview-bot && node bot.js --timeframe 4H >> logs/cron.log 2>&1
0 9 * * *   cd ~/tradingview-bot && node bot.js --timeframe 1D >> logs/cron.log 2>&1
0 * * * *   cd ~/tradingview-bot && node bot.js --timeframe 1H >> logs/cron.log 2>&1
```

### 5. Watch-Run (manuell bestaetigen)
```bash
ssh user@<vps-ip> "cd ~/tradingview-bot && node bot.js"
```
Erwarteter Output: rules.json lesen → Safety-Check → kein Trade (Paper-Mode) → trades.csv Eintrag.

### 6. Tax-Vorbereitung
Pruefe ob `trades.csv` mit folgenden Spalten angelegt wird:
`timestamp, asset, direction, entry_price, exit_price, quantity, pnl, notes`

## Fertig wenn
- Cron laeuft auf VPS (`crontab -l` zeigt alle 3 Eintraege).
- Ein manueller Watch-Run produziert `trades.csv`-Eintrag ohne Fehler.
- `PAPER_TRADING=true` in VPS-.env bestaetigt.

## Output
- `~/tradingview-bot/` auf VPS (deployed)
- `trades.csv` (erster Eintrag aus Paper-Run)
- Cron-Jobs auf VPS aktiv

## Guardrails
- `PAPER_TRADING=true` MUSS in VPS-.env vor dem ersten Cron-Run. Nie `PAPER_TRADING=false` ohne explizite Heinrich-Freigabe in separatem WO. Disclaimer in logs: "Diese Ausfuehrung ist kein Finanzberater. Paper-Trading."
