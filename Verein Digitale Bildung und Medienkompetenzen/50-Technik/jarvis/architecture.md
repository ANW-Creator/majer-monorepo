# Jarvis — Architektur-Spezifikation

**Quelle:** Video 26 (XsceN-hEit4) + eigene Erweiterungen
**Basis-Verzeichnis:** `/Users/heinrich/dev/majer-monorepo/tools/jarvis/`
**Status:** Grundstruktur implementiert

---

## System-Übersicht

Jarvis ist ein lokaler, sprachgesteuerter persönlicher Assistent. Er verbindet:
- Den YT Strategy Agent (VPS `187.127.70.15:8001`) als Trading-Intelligence-Tool
- Obsidian als Second Brain / Task-System
- Browser-Steuerung für Web-Recherche
- Bildschirm-Lesen via Claude Vision
- Selbst-Monitoring via Health Checks

```
[Doppeltes Klatschen auf Mac]
         ↓
[startup.py] → öffnet Apps (Obsidian, VS Code, Spotify, Chrome/Jarvis)
         ↓
[Chrome — WebSpeech API] → kostenlose Spracherkennung
         ↓
[FastAPI Server — localhost:8000]
Empfängt Text → System-Prompt + History → Anthropic API
         ↓
[Claude Haiku — claude-haiku-4-5-20251001]
Direkte Antwort ODER Tool-Calls
         ↓
Tools:
├── strategies    → VPS API → Trading-Regeln aller Channels
├── search_web    → Web-Recherche (httpx + DuckDuckGo)
├── read_screen   → Screenshot + Claude Vision
├── open_browser  → Playwright (Browser steuern)
└── read_obsidian → Dateisystem → Vault Inbox
         ↓
[11 Labs TTS] → Audio-Bytes → Chrome → Audio-Playback
```

---

## Dateistruktur

```
tools/jarvis/
├── server.py              # FastAPI, Tool-Routing, Conversation History
├── tools/
│   ├── __init__.py
│   ├── strategies.py      # YT Agent API: GET /strategies[/{handle}]
│   ├── browser.py         # Playwright: open_url, click, type, screenshot
│   ├── screen.py          # Screenshot + Claude Vision
│   ├── obsidian.py        # Vault-Reader: Inbox, Notizen
│   └── search.py          # DuckDuckGo HTML scrape (kein API-Key nötig)
├── frontend/
│   └── index.html         # WebSpeech + Jarvis UI + Audio Playback
├── startup.py             # Double-Clap (sounddevice) + App-Launcher (subprocess)
├── health_check.py        # Self-Validation: Infrastructure + Data Quality + API
├── scheduler.py           # APScheduler: Health jede Stunde, Strategie-Refresh
├── logs/                  # health.jsonl, interactions.jsonl (append-only)
├── config.json.example    # Template: name, city, obsidian_path, apps, spotify_url
├── .env.example           # ANTHROPIC_API_KEY, ELEVENLABS_API_KEY, YT_AGENT_TOKEN
├── requirements.txt
└── SETUP.md               # Claude Code Onboarding-Guide
```

---

## Health Check — Prüfebenen

### 1. Infrastructure Checks
- VPS YT Agent erreichbar (`GET /` → `{"status": "ok"}`)
- Auth funktioniert (`GET /strategies` mit Token → 200)
- Anthropic API erreichbar (minimaler Test-Call)
- 11 Labs API Key valid

### 2. Data Quality Checks
- Mindestens 1 Channel hat `has_data=True`
- Channels mit `has_data=True` haben `buy_count > 0`
- Alle `effective_confidence` Werte in `[0.0, 1.0]`
- Kein `rule` Feld leer/null bei `has_data=True` Channels
- Changelog nicht leer bei bekannten aktiven Channels

### 3. Freshness Checks
- Letztes Video jedes Channels maximal 7 Tage alt (Warnung bei >3 Tage)
- Mindestens 1 neues Video in den letzten 24h verarbeitet

### 4. Jarvis-spezifisch
- Obsidian-Vault-Pfad existiert und ist lesbar
- Playwright installiert (`playwright install chromium`)
- `sounddevice` Mikrofon-Zugriff vorhanden
- Frontend `index.html` existiert

**Output:** `logs/health.jsonl` — ein JSON-Objekt pro Check-Run, append-only.

---

## Erweiterungsplan (Phasen)

**Phase 1 (jetzt):** Grundstruktur — Voice → Claude Haiku → Tools → TTS
**Phase 2:** IB Portfolio Tool (wenn IB Konto vorhanden)
**Phase 3:** Video-Editing Tool (VideoUS + Hyperframes)
**Phase 4:** n8n-Workflow-Trigger via Jarvis-Sprachbefehl
**Phase 5:** Nova OS Dashboard als Jarvis-Kontext (aktuelle Strategie-Lage)

---

## Konfigurations-Schema (config.json)

```json
{
  "user_name": "Heinrich",
  "user_title": "Sir",
  "city": "Hamburg",
  "obsidian_vault_path": "/path/to/vault",
  "obsidian_inbox_path": "Inbox",
  "apps_on_startup": [
    {"name": "Obsidian", "path": "/Applications/Obsidian.app"},
    {"name": "Spotify", "spotify_url": "spotify:track:..."}
  ],
  "yt_agent_url": "http://187.127.70.15:8001",
  "elevenlabs_voice_id": "IFNqVBsJqFSJuMpDJlHL",
  "server_port": 8000
}
```

