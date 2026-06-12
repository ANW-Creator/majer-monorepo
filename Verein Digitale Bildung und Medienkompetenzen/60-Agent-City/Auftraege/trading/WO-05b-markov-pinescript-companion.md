---
wo_id: WO-05b
titel: Markov Regime — PineScript v5 Companion-Indikator
pillar: trading
model: sonnet
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/05_markov-regime.md
---

# WO-05b: Markov Regime — PineScript v5 Companion-Indikator

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/05_markov-regime.md` — Manifest (PineScript-Companion Abschnitt, Modul-Beschreibung)

## Auftrag
Schreibe den PineScript v5-Indikator "Markov Regime — Bull/Bear/Sideways" als vollstaendige `.pine`-Datei. Der Indikator visualisiert das Markov-Regime direkt im TradingView-Chart: Ribbon-Hintergrund, Transition-Matrix-Tabelle und Stationary-Distribution-Tabelle.

## Spezifikation

### Regime-Berechnung (in PineScript nachgebaut, kein Python-Call)
- Rolling 20-Tage-Return-Labeling: `close/close[20] - 1`
  - Bull: return > +0.02
  - Bear: return < -0.02
  - Sideways: sonst
- 3×3 Transition-Matrix aus Rollendem Fenster (z.B. 252 Bars): unrolled (kein array-loop), 9 explizite Zaehler-Variablen.
- Matmul fuer n-step Forecast: unrolled fuer n=1 und n=5.
- Stationary Distribution: approximiert via 20-step Power-Matrix (unrolled).

### Visualisierung
- **Ribbon:** `bgcolor()` in 3 Farben (desaturiert):
  - Bull: `color.new(color.green, 85)`
  - Bear: `color.new(color.red, 85)`
  - Sideways: `color.new(color.gray, 90)`
- **Transition-Matrix-Tabelle** (oben rechts): 3×3 Grid, Zeilen=Von, Spalten=Nach, Werte als Prozentzahlen.
- **Stationary-Distribution-Tabelle** (oben links): 1×3, Bull/Bear/Sideways %.

### Inputs
- `int lookback = 252` — Fenster fuer Matrix-Schaetzung
- `int window = 20` — Regime-Label-Fenster
- `float bull_thresh = 0.02`
- `float bear_thresh = -0.02`

### Datei-Output
Speichere als `~/markov-companion.pine`.

## Schritte
1. Schreibe den vollstaendigen PineScript v5-Code (kein v6 wegen matmul-Constraints).
2. Alle 3×3 Matrix-Operationen UNROLLED implementieren (keine Schleifen, da PineScript-Limitierung).
3. Tabellen mit `table.new`, `table.cell` implementieren.
4. Palette: alle Farben desaturiert (transparency 75-90).
5. Wenn TV-MCP verfuegbar: `pine_smart_compile` + `pine_get_errors` (max 3 Fix-Loops).

## Fertig wenn
- `~/markov-companion.pine` existiert.
- Kein Compile-Fehler (via TV-MCP oder manuell verifiziert).
- Ribbon + beide Tabellen sind im Code vorhanden.

## Output
- `~/markov-companion.pine`

## Guardrails
- Kein Python-Aufruf aus PineScript. Kein externe API-Call. Nur Chart-Daten nutzen. Kein Geld-Flow.
