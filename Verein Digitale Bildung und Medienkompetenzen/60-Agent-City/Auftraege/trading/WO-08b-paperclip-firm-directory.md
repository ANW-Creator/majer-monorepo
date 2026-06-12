---
wo_id: WO-08b
titel: Trading Firm Paperclip — Firm-Directory + risk-thresholds.json
pillar: trading
model: sonnet
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/08_trading-firm-paperclip.md
---

# WO-08b: Trading Firm Paperclip — Firm-Directory + risk-thresholds.json

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/08_trading-firm-paperclip.md` — Manifest (Phase 5, Firm-Dir-Struktur, risk-thresholds.json = Gesetz)

## Auftrag
Erstelle das vollstaendige Firm-Verzeichnis mit allen Unterordnern und der `risk-thresholds.json` (diese Datei ist Gesetz — nur Heinrich aendert sie). Voraussetzung: WO-08a abgeschlossen und Firm-Slug bekannt.

## Schritte

### Phase 5 — Firm-Directory anlegen
Erstelle `~/<firm-slug>/` mit folgender Struktur:
```
~/<firm-slug>/
├── agents/
│   ├── ceo/
│   │   └── AGENTS.md          # CEO-Soul (Schritt 1: Platzhalter)
│   ├── research/
│   │   └── AGENTS.md
│   ├── backtest/
│   │   └── AGENTS.md
│   ├── risk/
│   │   └── AGENTS.md
│   ├── execution/
│   │   └── AGENTS.md
│   └── cost-optimizer/
│       └── AGENTS.md
├── strategies/
│   └── .gitkeep
├── logs/
│   └── .gitkeep
├── memory/
│   └── .gitkeep
└── config/
    └── risk-thresholds.json   # Gesetz
```

### risk-thresholds.json schreiben
Werte basierend auf Risk-Toleranz aus WO-08a Intake:
```json
{
  "_comment": "GESETZ. Nur Heinrich aendert diese Datei. CEO darf live NICHT autorisieren.",
  "_last_changed_by": "Heinrich",
  "_version": "1.0",
  "min_sharpe": 1.2,
  "max_drawdown_pct": 15.0,
  "min_backtest_months": 6,
  "min_paper_days": 30,
  "board_approval_required_for_live": true,
  "paper_trading_default": true
}
```
Werte anpassen basierend auf Intake:
- konservativ: min_sharpe=1.5, max_dd=10
- moderat: min_sharpe=1.2, max_dd=15
- aggressiv: min_sharpe=0.8, max_dd=25

### Platzhalter AGENTS.md fuer jeden Agenten
Jede `AGENTS.md` enthaelt als Platzhalter:
```
# <Agent-Name> — <Rolle>
Status: Ausstehend (WO-08c fuellt diesen aus)
```

## Fertig wenn
- `~/<firm-slug>/config/risk-thresholds.json` existiert mit allen 7 Feldern.
- Alle 6 `agents/<name>/AGENTS.md` Platzhalter existieren.
- `strategies/`, `logs/`, `memory/` Verzeichnisse vorhanden.

## Output
- `~/<firm-slug>/config/risk-thresholds.json`
- `~/<firm-slug>/agents/*/AGENTS.md` (6 Platzhalter)

## Guardrails
- risk-thresholds.json ist schreibgeschuetzt (chmod 444 nach Erstellung). Kein Agent-Code darf diesen Wert ueberschreiben. Nur Heinrich kann aendern.
