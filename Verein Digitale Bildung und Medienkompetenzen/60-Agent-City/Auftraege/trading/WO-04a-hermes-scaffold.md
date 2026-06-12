---
wo_id: WO-04a
titel: Hermes Self-Improving — Scaffold + Strategie-Intake
pillar: trading
model: sonnet
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/04_hermes-self-improving.md
---

# WO-04a: Hermes Scaffold + Strategie-Intake

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/04_hermes-self-improving.md` — Manifest (Phasen 0–3, Verzeichnisstruktur, Datei-Specs)

## Auftrag
Erstelle das vollstaendige Verzeichnis-Skelett fuer das Hermes-Trading-System und fuehre den Strategie-Intake durch. Das Ergebnis ist eine befuellte `goal.yaml` und alle Python-Dateien als leere (aber kompilierbare) Stubs. Hermes selbst wird in diesem Schritt NICHT installiert — das ist WO-04d.

## Schritte
1. **Phase 0 — Work-Mode:** Env-Check: `git --version`, `node --version`. Wenn nicht vorhanden: status=blockiert + eskalieren.

2. **Phase 2 — Strategie-Intake:** Stelle Heinrich 5 Fragen (eine nach der anderen, AskUserQuestion):
   - Asset (z.B. BTC/USDT, SPY)
   - Ziel-Rendite in 30 Tagen (%)
   - Max Drawdown (%)
   - Min Sharpe Ratio
   - Reflection-Frequenz (nach wie vielen closed Trades)

3. **Phase 3 — Scaffold:** Erstelle folgende Verzeichnisstruktur:
   ```
   ~/hermes-trading/
   ├── state/
   │   └── goal.yaml          # befuellt aus Intake
   ├── agents/
   │   └── strategy.yaml      # v01, RSI-Entry threshold=30, stop_loss=2.0, position_size_r=0.5
   ├── logs/
   │   └── trades.jsonl       # leer
   ├── adapters/
   │   ├── price.py           # Stub
   │   ├── onchain.py         # Stub
   │   ├── news.py            # Stub
   │   └── macro.py           # Stub
   ├── run.py                 # Entrypoint-Stub
   ├── loop.py                # Async-Loop-Stub
   ├── reflect.py             # Reflection-Stub (--fallback + --hermes flags)
   ├── score.py               # Score-Stub → [-1,+1]
   ├── Dockerfile             # python3.11 + uv
   └── .env                   # paper default, I_ACCEPT_RISK=false
   ```

4. `goal.yaml` mit den Intake-Antworten befuellen:
   ```yaml
   asset: <antwort>
   target_return_30d: <antwort>
   max_drawdown: <antwort>
   min_sharpe: <antwort>
   failure_below: <antwort>
   reflection_every: <antwort>
   one_variable_only: true
   ```

5. `strategy.yaml` v01 schreiben:
   ```yaml
   version: v01
   rsi_entry_threshold: 30
   stop_loss: 2.0
   position_size_r: 0.5
   ```

6. `.env` schreiben (NIE Secrets hardcoden):
   ```
   PAPER_TRADING=true
   I_ACCEPT_RISK=false
   ANTHROPIC_API_KEY=  # aus ENV, nie hardcoden
   ```

## Fertig wenn
- `~/hermes-trading/` existiert mit allen beschriebenen Dateien.
- `goal.yaml` ist mit Intake-Antworten befuellt.
- `strategy.yaml` v01 vorhanden.
- `.env` hat `PAPER_TRADING=true` und `I_ACCEPT_RISK=false`.
- Alle `.py`-Stubs kompilierbar (`python -m py_compile`).

## Output
- `~/hermes-trading/` (gesamtes Verzeichnis)

## Guardrails
- `I_ACCEPT_RISK=false` und `PAPER_TRADING=true` duerfen NICHT geaendert werden. Keine API-Keys hardcoden. Hermes NICHT in diesem Schritt installieren.
