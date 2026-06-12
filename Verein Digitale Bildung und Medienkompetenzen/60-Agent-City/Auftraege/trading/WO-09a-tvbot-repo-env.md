---
wo_id: WO-09a
titel: TradingView Bot — Repo klonen + Exchange-Env (BitGet, Withdrawals OFF)
pillar: trading
model: sonnet
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/09_tradingview-bot.md
---

# WO-09a: TradingView Bot — Repo klonen + Exchange-Env

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/09_tradingview-bot.md` — Manifest (Setup Steps 0–2b, Deps, .env-Spec)

## Auftrag
Klone das TradingView-MCP-Trading-Repo und konfiguriere alle Exchange-Umgebungsvariablen. Withdrawals muessen AUS sein, IP-Whitelist muss gesetzt sein. Kein Bot laeuft noch in diesem Schritt.

## Schritte

### Step 0 — Yapper (mac)
Pruefe ob Yapper installiert ist (optional, fuer Voice-Modus). Wenn nicht: weiter ohne.

### Step 1 — Repo klonen
```bash
git clone https://github.com/jackson-video-resources/claude-tradingview-mcp-trading \
  ~/tradingview-bot
cd ~/tradingview-bot
npm install
```

### Step 2 — Exchange konfigurieren (BitGet default)
Erstelle `~/tradingview-bot/.env`:
```
# Exchange (BitGet default, 10 Optionen verfuegbar)
BITGET_API_KEY=        # aus Exchange-Dashboard
BITGET_API_SECRET=     # aus Exchange-Dashboard
BITGET_PASSPHRASE=     # aus Exchange-Dashboard

# Guardrails (PFLICHT vor jedem Start)
PORTFOLIO_VALUE_USD=   # Gesamtes Portfolio in USD
MAX_TRADE_SIZE_USD=    # Maximale Groesse eines einzelnen Trades
MAX_TRADES_PER_DAY=    # Tages-Limit fuer Trades

# Safety
PAPER_TRADING=true     # NIEMALS ohne explizite Freigabe auf false

# Optional
APIFY_API_KEY=         # nur wenn Strategie-Scrape (WO-09b)
```

### Exchange-Setup Checkliste (Heinrich muss bestaetigen)
Vor dem Weitermachen mit WO-09b muss Heinrich bestaetigen:
- [ ] BitGet API-Key nur auf mobil erstellt (nicht auf Desktop)
- [ ] **Withdrawals AUS** (API-Permission: kein "Withdraw")
- [ ] IP-Whitelist gesetzt (nur VPS-IP oder lokale IP)
- [ ] `PORTFOLIO_VALUE_USD`, `MAX_TRADE_SIZE_USD`, `MAX_TRADES_PER_DAY` in .env eingetragen

## Fertig wenn
- `~/tradingview-bot/` existiert, `npm install` ohne Fehler.
- `.env` vorhanden (ohne echte Keys — Heinrich traegt sie manuell ein).
- Exchange-Checkliste von Heinrich bestaetigt.

## Output
- `~/tradingview-bot/` (geklontes Repo)
- `~/tradingview-bot/.env` (Template ohne echte Keys)

## Guardrails
- NIEMALS API-Keys in Dateien schreiben. Heinrich traegt sie manuell ein. `PAPER_TRADING=true` ist Default und darf nicht geaendert werden. Withdrawals OFF ist Non-Verhandelbar — ohne diese Bestaetigung kein naechster Schritt.
