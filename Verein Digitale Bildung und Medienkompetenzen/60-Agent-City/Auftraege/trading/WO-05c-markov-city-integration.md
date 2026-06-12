---
wo_id: WO-05c
titel: Markov Regime — City-Integration (Regime-Tag Broadcast)
pillar: trading
model: sonnet
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/05_markov-regime.md
---

# WO-05c: Markov Regime — City-Integration (Regime-Tag Broadcast)

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/05_markov-regime.md` — Manifest (City-Integration Abschnitt, Hermes-Referenz)
- `apps/nova/agents/city/_master/ARCHITECTURE.md` — falls vorhanden: Master-Orchestrator-Interface

## Auftrag
Verdrahte den Markov-Skill als stadtweiten "Markt-Regime"-Indikator. Der Skill laeuft regelmaessig (cron oder manuell durch Master-Orchestrator), schreibt das aktuelle Regime-Tag in eine geteilte State-Datei, und andere Systeme (insb. Hermes in WO-04) lesen diesen Tag.

## Schritte

### 1. Regime-Tag Wrapper schreiben
Erstelle `~/markov-city-bridge/regime_tag.py`:
```python
# Liest Markov-Skill-Output, schreibt aktuelles Regime in shared state
# Output: ~/agent-city-state/regime.json
# Format: {"regime": "Bull"|"Bear"|"Sideways", "ticker": "SPY", "updated_at": "ISO-8601", "confidence": float}
```
Nutzt `subprocess` um `uv run python -m markov_hedge_fund_method.run --ticker SPY --years 2 --window 20` aufzurufen und den letzten Regime-Tag zu extrahieren.

### 2. Shared State Directory anlegen
- `~/agent-city-state/regime.json` (Ausgabe-Datei)
- `~/agent-city-state/README.md` (erklaert das Format fuer andere Buerger)

### 3. Hermes-Integration dokumentieren
In `~/hermes-trading/adapters/macro.py` den Stub ersetzen durch:
```python
async def fetch_macro() -> dict:
    """Liest Regime-Tag aus ~/agent-city-state/regime.json"""
    # Faellt zurueck auf {"data": None} wenn Datei nicht existiert
```

### 4. Cron-Eintrag dokumentieren (nicht aktivieren)
Kommentar in `regime_tag.py`:
```
# Empfohlener Cron: taeglich 07:00 UTC
# 0 7 * * * uv run python ~/markov-city-bridge/regime_tag.py
# Master-Orchestrator kann diesen Script auch direkt triggern.
```

## Fertig wenn
- `~/markov-city-bridge/regime_tag.py` existiert und laeuft ohne Fehler.
- `~/agent-city-state/regime.json` wird mit validem Inhalt geschrieben.
- `~/hermes-trading/adapters/macro.py` liest aus `regime.json`.

## Output
- `~/markov-city-bridge/regime_tag.py`
- `~/agent-city-state/regime.json` (initial leer oder mit Test-Wert)
- `~/agent-city-state/README.md`
- `~/hermes-trading/adapters/macro.py` (aktualisiert)

## Guardrails
- Nur Lese-/Schreib-Zugriff auf lokale Dateien. Kein Netzwerk-Aufruf in diesem WO ausser dem Markov-Skill (der yfinance intern nutzt). Kein Geld-Flow.
