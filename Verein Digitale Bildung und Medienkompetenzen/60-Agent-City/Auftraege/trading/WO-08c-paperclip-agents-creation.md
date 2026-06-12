---
wo_id: WO-08c
titel: Trading Firm Paperclip — 6 Agenten via API erzeugen + AGENTS.md Souls
pillar: trading
model: sonnet
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/08_trading-firm-paperclip.md
---

# WO-08c: 6 Agenten via API erzeugen + AGENTS.md Souls

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/08_trading-firm-paperclip.md` — Manifest (Phase 7, Agenten-Tabelle, Delegation-Mechanik, Regeln)

## Auftrag
Erzeuge alle 6 Agenten der Trading-Firm via Paperclip-API (Node.js-Script) und befuelle ihre AGENTS.md-Dateien mit echten Instruktionen (Souls). Die Delegation-Mechanik (CEO weckt Specialists via @-Mention) muss in den AGENTS.md festgehalten sein.

Voraussetzung: WO-08a und WO-08b abgeschlossen, Paperclip laeuft auf Port 3100.

## Schritte

### 1. Node-Script `create-agents.js` schreiben
Erstelle `~/<firm-slug>/create-agents.js`:
```javascript
// Erzeugt 6 Agenten via Paperclip-API
// adapterConfig: { dangerouslySkipPermissions: false, cwd: "~/<firm-slug>" }
// Jeder Agent: { name, role, agentsmd_path }
```
Script liest Paperclip-API-Doku und erzeugt alle 6 Agenten in Sequenz. Gibt Agent-IDs in Konsole aus und speichert sie in `config/agent-ids.json`.

### 2. AGENTS.md Souls befuellen (6 Dateien)

**CEO (`agents/ceo/AGENTS.md`):**
```
Deine Rolle: CEO der Trading-Firm. Direkter Report an Heinrich (Board).
Mandat: Delegieren, reviewen, woechentlicher Board-Brief.
Du machst KEINE Specialist-Arbeit selbst.
Delegation: checkout task → create child issue (assigneeAgentId=<specialist-id>) 
→ PFLICHT: @mention Specialist in Kommentar (assignment allein weckt nicht)
→ patch own task auf "delegiert".
Nie live autorisieren. Nur Board (Heinrich) kann thresholds aendern.
```

**Research (`agents/research/AGENTS.md`):**
```
Scanne naechtlich: YT-Transkripte, arXiv, TradingView-Ideas, Reddit/r/algotrading.
Erstelle Research-Brief mit Score fuer Neuheit (0-10), Machbarkeit (0-10), Edge (0-10).
Output: ~/strategies/research-brief-YYYY-MM-DD.md
Bei Score >= 7/7/7: CEO via @mention informieren.
```

**Backtest (`agents/backtest/AGENTS.md`):**
```
Teste jede Idee aus Research-Brief. Logge IMMER — niemals loeschen (institutionelles Gedaechtnis).
Nutze TV-MCP `data_get_ohlcv` fuer Daten.
Metriken: Sharpe, Max-DD, Winrate. Kein Lookahead-Bias.
Output: ~/logs/backtest-<strategy-name>-<date>.json
Schwellwerte: risk-thresholds.json lesen (schreibgeschuetzt).
```

**Risk Management (`agents/risk/AGENTS.md`):**
```
Gatekeeper. Letzter Check vor live.
Checkliste (alle muessen bestanden sein):
  [x] Sharpe > min_sharpe (aus risk-thresholds.json)
  [x] Max-DD < max_drawdown_pct
  [x] >= min_backtest_months Backtest-Daten
  [x] >= min_paper_days Paper-Trading
  [x] Board (Heinrich) hat schriftlich freigegeben
Wenn eine Bedingung fehlt: STOP, @CEO benachrichtigen, Grund dokumentieren.
Nur Heinrich (Board) aendert Thresholds.
```

**Execution (`agents/execution/AGENTS.md`):**
```
Platziert Trades. DEFAULT: paper_trading_default=true (aus risk-thresholds.json).
Live nur bei explizitem Kommando: "activate live money trading" + board_approval_required=true erfuellt.
Bei Fehler: sofort auf Paper-Mode revertieren. Alle Trades in logs/trades.jsonl loggen.
Niemals mehr als MAX_TRADE_SIZE_USD in einem Trade.
```

**Cost Optimizer (`agents/cost-optimizer/AGENTS.md`):**
```
Woechentlich: Token-Spend analysieren. Report an CEO.
Aktionen: Haiku-Routing fuer einfache Tasks, Prompt-Trimming.
VERBOTEN: Risk- oder Execution-Logging kuerzen. Safety-Checks kuerzen.
Nur Komfort-Tasks (Research-Summarys, Status-Reports) optimieren.
```

### 3. Script ausfuehren
```bash
node create-agents.js
```
Output: `config/agent-ids.json` mit allen 6 Agent-IDs.

## Fertig wenn
- `node create-agents.js` laeuft ohne Fehler.
- `config/agent-ids.json` mit 6 validen IDs vorhanden.
- Alle 6 `agents/*/AGENTS.md` mit echten Instruktionen befuellt (kein Platzhalter-Text mehr).

## Output
- `~/<firm-slug>/create-agents.js`
- `~/<firm-slug>/config/agent-ids.json`
- `~/<firm-slug>/agents/ceo/AGENTS.md`
- `~/<firm-slug>/agents/research/AGENTS.md`
- `~/<firm-slug>/agents/backtest/AGENTS.md`
- `~/<firm-slug>/agents/risk/AGENTS.md`
- `~/<firm-slug>/agents/execution/AGENTS.md`
- `~/<firm-slug>/agents/cost-optimizer/AGENTS.md`

## Guardrails
- Execution-Agent darf KEINEN Live-Trade ausfuehren bis board_approval=true und alle Risk-Checks bestanden. dangerouslySkipPermissions muss false bleiben. Kein echtes Geld in diesem Schritt.
