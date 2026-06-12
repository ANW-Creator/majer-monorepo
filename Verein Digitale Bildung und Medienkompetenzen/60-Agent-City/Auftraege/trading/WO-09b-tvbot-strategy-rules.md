---
wo_id: WO-09b
titel: TradingView Bot — Strategie-Setup + rules.json (Safety-Check)
pillar: trading
model: sonnet
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/09_tradingview-bot.md
---

# WO-09b: TradingView Bot — Strategie-Setup + rules.json

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/09_tradingview-bot.md` — Manifest (Step 4, Pro-Run-Beschreibung, Safety-Check, rules.json)

## Auftrag
Erstelle die `rules.json`-Datei fuer den TradingView-Bot. Diese Datei definiert alle Entry/Exit-Regeln in plain English und ist das Herzstuck des Safety-Checks. Drei Wege: Demo-Strategie, eigene, oder Apify-Scrape aus YouTube-Transkript.

Voraussetzung: WO-09a abgeschlossen.

## Schritte

### Step 4 — Strategie-Wahl (AskUserQuestion)
Frage Heinrich: Welcher Modus?
- **A) Demo:** Verwende eingebaute Demo-Strategie (MACD-basiert).
- **B) Eigene:** Heinrich beschreibt Entry/Exit-Regeln in Plain English.
- **C) YouTube-Scrape:** Apify Transcript-Scraper + `prompts/01-extract-strategy.md` → rules.json.

### Modus A — Demo-Strategie
Erstelle `~/tradingview-bot/rules.json`:
```json
{
  "strategy_name": "MACD Demo",
  "version": "1.0",
  "asset": "BTC/USDT",
  "timeframe": "4H",
  "entry_rules": [
    {
      "condition": "MACD-Linie kreuzt Signal-Linie von unten nach oben",
      "plain_english": "Kaufe wenn MACD bullisch kreuzt",
      "direction": "LONG"
    }
  ],
  "exit_rules": [
    {
      "condition": "MACD-Linie kreuzt Signal-Linie von oben nach unten",
      "plain_english": "Verkaufe wenn MACD bearisch kreuzt",
      "direction": "CLOSE"
    }
  ],
  "stop_loss_pct": 2.0,
  "take_profit_pct": 4.0
}
```

### Modus C — YouTube-Scrape (wenn APIFY_API_KEY vorhanden)
1. YouTube-URL von Heinrich erhalten.
2. Apify Transcript-Scraper aufrufen (API: `https://api.apify.com/v2/acts/bernardo_api~youtube-transcript-scraper/runs`).
3. Transkript durch `prompts/01-extract-strategy.md` Prompt schicken.
4. Ergebnis als `rules.json` speichern.

### Safety-Check Erklaerung (PFLICHT nach rules.json)
Erstelle `~/tradingview-bot/safety-check-explainer.md`:
```markdown
# Safety-Check — Wie er funktioniert

Vor JEDEM Trade prueft der Bot ALLE entry_rules aus rules.json.
ALLE Conditions muessen gleichzeitig erfuellt sein (AND-Logik).
Wenn eine Condition nicht erfuellt: STOP. Bot nennt welche + aktuellen Wert.

Beispiel: "MACD = -0.003, Signal = 0.001 — Entry-Condition nicht erfuellt (MACD < Signal)"
```

## Fertig wenn
- `~/tradingview-bot/rules.json` existiert mit mindestens 1 Entry-Rule und 1 Exit-Rule.
- Jede Rule hat `plain_english`-Erklaerung.
- `safety-check-explainer.md` vorhanden.

## Output
- `~/tradingview-bot/rules.json`
- `~/tradingview-bot/safety-check-explainer.md`

## Guardrails
- rules.json ist Menschenlesbar — kein Algo-Jargon ohne plain_english. Stop-Loss-Wert MUSS vorhanden sein. Kein echtes Geld in diesem Schritt.
