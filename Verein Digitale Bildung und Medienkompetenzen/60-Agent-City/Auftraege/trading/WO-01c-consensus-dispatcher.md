---
wo_id: WO-01c
titel: Insider Routines — Sophie (Consensus) + Ross (Dispatcher)
pillar: trading
model: sonnet
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/01_insider-routines.md
---

# WO-01c: Sophie + Ross

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/01_insider-routines.md` — Manifest (Consensus + Dispatcher Abschnitte)

## Auftrag
Schreibe `sophie.py` (Consensus-Agent) und `ross.py` (Dispatcher). Beide sind reine lokale Logik ohne Claude-Calls. Sophie liest das 7-Tage-Signal-Fenster und feuert Consensus wenn ≥3 Scouts denselben Ticker+Direction signalisieren. Ross sendet bei Consensus via Email (immer) + Telegram (optional).

## Schritte
1. **sophie.py** (`~/insider-routines/agents/sophie.py`):
   - Alle 30 min ausführen (Schedule-Hinweis im Kommentar, Cron in WO-01d).
   - ENV: `SOPHIE_MIN_AGREE` (default 3), `SOPHIE_WINDOW_DAYS` (default 7).
   - Logik: `common.read_window("signals", days=SOPHIE_WINDOW_DAYS)` → gruppiere nach (ticker, direction) → wenn count ≥ SOPHIE_MIN_AGREE: `common.record_consensus(ticker, direction, count)`.
   - Doppel-Fire vermeiden: prüfe ob Consensus für diesen ticker+direction heute schon dispatched (neue Spalte `dispatched` in consensus-table, default 0).
   - Kein Claude-Call.

2. **ross.py** (`~/insider-routines/agents/ross.py`):
   - Alle 30 min ausführen (direkt nach Sophie).
   - Liest `consensus`-Table: alle Zeilen mit `dispatched = 0`.
   - Pro Zeile: `common.render_consensus(row)` → `common.send_email(...)` (immer) + `common.send_telegram(...)` (optional, no-op wenn kein Token).
   - Markiert Zeile als `dispatched = 1`.
   - NIE Trades. Nur informieren.

## Fertig wenn
- Beide Scripts kompilierbar ohne Fehler.
- sophie.py schreibt keinen doppelten Consensus für denselben ticker+direction am selben Tag.
- ross.py markiert dispatched = 1 nach Versand.

## Output
- `~/insider-routines/agents/sophie.py`
- `~/insider-routines/agents/ross.py`

## Guardrails
- NIE Trades. Kein Claude-API-Call in sophie/ross. Alle ENV-Vars aus common. Bei fehlender Gmail-Config: log + skip (kein crash).
