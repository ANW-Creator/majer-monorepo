---
wo_id: WO-04b
titel: Hermes Self-Improving — Loop/Reflect/Score Implementierung
pillar: trading
model: sonnet
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/04_hermes-self-improving.md
---

# WO-04b: Loop/Reflect/Score Implementierung

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/04_hermes-self-improving.md` — Manifest (Phase 3 Detail, loop.py/reflect.py/score.py/adapters Specs)

## Auftrag
Fuelle die in WO-04a erstellten Python-Stubs mit echter Logik. Das Ergebnis ist ein lokal lauffaehiger Hermes-Trading-Worker (paper only). Hermes-Brain und Railway-Deploy kommen in separaten WOs (04c/04d).

Voraussetzung: WO-04a muss fertig sein (`~/hermes-trading/` existiert).

## Schritte

### loop.py — Async Main-Loop
```python
# Alle 60s: adapters → eval strategy.yaml → paper-trade → log trades.jsonl → heartbeat
# Retries: 3 pro Adapter-Fehler
# Circuit-Breaker: nach 5 aufeinanderfolgenden Fehlern → stop + Log-Eintrag
# Kein Live-Trade solange PAPER_TRADING=true oder I_ACCEPT_RISK=false
```
Implementiere: asyncio-Loop, lade `strategy.yaml` bei jedem Tick (hot-reload), schreibe jeden simulierten Trade als JSON-Zeile nach `logs/trades.jsonl` (Felder: timestamp, asset, direction, entry, exit, pnl, strategy_version).

### reflect.py — Reflexions-Engine
Zwei Modi (CLI-Flags):
- `--fallback`: deterministisch, kein Claude-Call. Liest letzten N Trades aus `trades.jsonl`, berechnet Win-Rate und Avg-PnL, schreibt Hypothese als Text nach `state/hypotheses_v{N}.md`, aendert EINE Variable in `strategy.yaml` (bump version).
- `--hermes`: production mode (aktiviert erst nach WO-04d). Platzhalter-Stub der "hermes not installed" loggt und auf --fallback faellt zurueck.

### score.py — Score-Funktion
Input: Liste von Trade-Dicts. Output: float im Bereich [-1, +1].
Formel: `score = tanh(sharpe * winrate - drawdown_penalty)` (oder aehnlich skalierbar). Exportiert `score_trades(trades: list) -> float`.

### adapters/price.py
Async-Funktion `fetch_price(asset: str) -> dict`. Nutzt `yfinance` als Default-Backend. Schema: `{asset, price, timestamp, schema_version: "1.0"}`. Bei SchemaError: raise `SchemaError` (halts loop).

### adapters/onchain.py / news.py / macro.py
Stubs mit `async def fetch_*() -> dict` die `{"data": None, "schema_version": "1.0"}` zurueckgeben (graceful degrade bis echte Daten-Quellen verdrahtet werden).

### run.py — Entrypoint
```python
if __name__ == "__main__":
    import asyncio
    from loop import run_loop
    asyncio.run(run_loop())
```

### Dockerfile
```dockerfile
FROM python:3.11-slim
RUN pip install uv
WORKDIR /app
COPY . .
RUN uv pip install --system yfinance pyyaml
CMD ["python", "run.py"]
```

## Fertig wenn
- `loop.py`, `reflect.py`, `score.py`, `run.py`, alle Adapter, `Dockerfile` sind implementiert (kein Stub-Inhalt mehr).
- `python -m py_compile loop.py reflect.py score.py run.py adapters/price.py` fehlerfrei.
- `python run.py` startet ohne Import-Fehler (Paper-Mode, kein Geld).
- `python reflect.py --fallback` laeuft ohne Fehler und schreibt `state/hypotheses_v01.md`.

## Output
- `~/hermes-trading/loop.py`
- `~/hermes-trading/reflect.py`
- `~/hermes-trading/score.py`
- `~/hermes-trading/run.py`
- `~/hermes-trading/adapters/price.py`
- `~/hermes-trading/adapters/onchain.py`
- `~/hermes-trading/adapters/news.py`
- `~/hermes-trading/adapters/macro.py`
- `~/hermes-trading/Dockerfile`

## Guardrails
- Paper only: keine echten Orders ausfuehren. Kein Live-Code solange `I_ACCEPT_RISK=false`. Schreibzugriff nur in `~/hermes-trading/` bzw. `/app`. Bei Fehler: einzeilige Log-Nachricht + graceful stop, kein Stack-Trace-Crash.
