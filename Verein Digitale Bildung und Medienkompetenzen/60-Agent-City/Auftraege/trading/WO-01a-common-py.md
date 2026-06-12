---
wo_id: WO-01a
titel: Insider Routines — agents/common.py (Foundation-Modul)
pillar: trading
model: sonnet
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/01_insider-routines.md
---

# WO-01a: agents/common.py — Foundation

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/01_insider-routines.md` — Manifest (Architektur, Files-Sektion, Config/Deps)

## Auftrag
Schreibe `~/insider-routines/agents/common.py` — das Foundation-Modul das alle 7 Scout/Consensus/Dispatcher-Agenten importieren. Dieses Modul liefert alle shared Utilities. Paper-only, kein Trade-Ausführen.

## Schritte
1. Erstelle `~/insider-routines/` Verzeichnisstruktur:
   ```
   insider-routines/
   ├── agents/
   ├── config/
   ├── install/
   └── .state/
   ```
2. Schreibe `~/insider-routines/agents/common.py` mit folgenden Funktionen (aus Manifest Abschnitt "Files"):
   - `get_claude(model: str) -> anthropic.Anthropic` — Client aus ENV `ANTHROPIC_API_KEY`
   - `run_scout(prompt: str, model: str = "claude-sonnet-4-5") -> str` — Anthropic SDK call, gibt structured text zurück
   - `read_window(table: str, days: int = 7) -> list[dict]` — liest rollendes Fenster aus SQLite state.db
   - `record_signal(ticker: str, direction: str, source: str, metadata: dict)` — INSERT in `signals` table
   - `record_consensus(ticker: str, direction: str, agree_count: int)` — INSERT in `consensus` table
   - `send_email(subject: str, body: str)` — Gmail SMTP via ENV `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `GMAIL_TO`
   - `send_telegram(message: str)` — optional, ENV `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`; no-op wenn nicht gesetzt
   - `log(agent: str, message: str)` — ISO-Timestamp + Agent-Name stdout
   - `render_consensus(consensus_row: dict) -> str` — formatiert Consensus für Email/Telegram
   - `init_db()` — erstellt SQLite `~/.state/state.db`, tables `signals` + `consensus` falls nicht vorhanden
3. Models override via ENV: `SCOUT_MODEL` (default sonnet-4-5), `FAST_MODEL` (default haiku-4-5), `DEEP_MODEL` (default opus-4-7).
4. PEP668-kompatible Imports (`python-dotenv`, `anthropic`) — Install via `pip install --user --break-system-packages`.
5. `if __name__ == "__main__"`: `init_db(); log("common", "DB initialized")` als Smoke-Test.

## Fertig wenn
- `~/insider-routines/agents/common.py` existiert mit allen 9 Funktionen + init_db.
- `python -m py_compile agents/common.py` läuft ohne Fehler.

## Output
- `~/insider-routines/agents/common.py`
- `~/insider-routines/.state/` (leeres Dir, init_db erstellt state.db beim ersten Run)

## Guardrails
- Kein Trade-Ausführen. Keine Hardcodes von API-Keys — nur ENV. Paper/inform only. Bei fehlendem Anthropic-Key: graceful log statt crash.
