---
wo_id: WO-09d
titel: TradingView Bot — Safety-Check-Log Review + City-Tab Config
pillar: trading
model: fable
hitl: approve
risk: none
status: offen
quelle: apps/nova/agents/city/09_tradingview-bot.md
---

# WO-09d: TradingView Bot — Safety-Check-Log Review + City-Tab Config

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/09_tradingview-bot.md` — Manifest (Pro-Run-Abschnitt, Safety-Check, City-Integration, Disclaimer)

## Auftrag
Werte das Safety-Check-Log aus dem Paper-Run aus (WO-09c), beurteile ob die Strategie-Bedingungen in rules.json korrekt formuliert sind, und konfiguriere den City-Tab fuer den Bot-Status. Dieses WO erfordert Urteilsvermoegen (fable).

Voraussetzung: WO-09c abgeschlossen, mindestens 24h Paper-Run-Daten vorhanden.

## Schritte

### 1. Safety-Check-Log auswerten
Lies `~/tradingview-bot/safety-check-log.json` (oder VPS-Equivalent):
- Welche Entry-Conditions werden am haeufigsten NICHT erfuellt?
- Gibt es fehlerhafte Bedingungen (immer true oder immer false)?
- Ist die Fail-Meldung verstaendlich (plain-English aus rules.json)?

Erstelle `~/tradingview-bot/safety-audit-YYYY-MM-DD.md` mit:
- Zusammenfassung der letzten N Safety-Check-Ergebnisse
- Empfehlung: rules.json anpassen? Welche Conditions?
- Einschaetzung: Ist die Strategie realistisch (kein Over-Fit auf wenige Bars)?

### 2. City-Tab Konfiguration
Dokumentiere in `~/tradingview-bot/city-tab-config.json`:
```json
{
  "tab_title": "TradingView Bot",
  "sections": [
    {"name": "Bot-Status", "source": "logs/cron.log", "last_n_lines": 20},
    {"name": "Safety-Check-Log", "source": "safety-check-log.json"},
    {"name": "Trades (Paper)", "source": "trades.csv"}
  ],
  "disclaimer": "Kein Finanzberater. Alle Signale sind informativ. Paper-Trading bis zur expliziten Freigabe."
}
```

### 3. Live-Trading Gate dokumentieren
Erstelle `~/tradingview-bot/LIVE-GATE.md`:
```markdown
# Live-Trading Gate — Checkliste fuer Heinrich

Dieser Bot laeuft im PAPER_TRADING=true Modus.
Um Live zu gehen: JEDE der folgenden Bedingungen muss erfuellt sein.

- [ ] >= 30 Tage Paper-Trading ohne System-Fehler
- [ ] Safety-Audit bestanden (WO-09d abgeschlossen)
- [ ] Heinrich hat .env auf VPS manuell auf PAPER_TRADING=false gesetzt
- [ ] Withdrawals sind OFF auf Exchange verifiziert (nochmal pruefen)
- [ ] IP-Whitelist auf Exchange aktuell

DISCLAIMER: Kein Finanzberater. Trading-Bots koennen Kapital verlieren.
```

## Fertig wenn
- `safety-audit-YYYY-MM-DD.md` mit Beurteilung vorhanden.
- `city-tab-config.json` vorhanden.
- `LIVE-GATE.md` mit vollstaendiger Checkliste vorhanden.

## Output
- `~/tradingview-bot/safety-audit-YYYY-MM-DD.md`
- `~/tradingview-bot/city-tab-config.json`
- `~/tradingview-bot/LIVE-GATE.md`

## Guardrails
- Kein `PAPER_TRADING=false` in diesem WO. Live-Freigabe ist ein separater Schritt durch Heinrich. Disclaimer in jeder Ausgabe-Datei.
