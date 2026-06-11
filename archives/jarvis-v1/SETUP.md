# SETUP.md — Jarvis Onboarding

Führe diese Datei mit Claude Code aus: `Führe das Setup aus`

Claude wird die folgenden Schritte ausführen und dir dabei Fragen stellen.

---

## Schritt 1: Voraussetzungen prüfen

Claude prüft:
- Python 3.11+ installiert?
- pip verfügbar?
- Homebrew installiert (für ffmpeg falls Video-Editing gewünscht)?

## Schritt 2: Python-Dependencies installieren

```bash
cd tools/jarvis
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/playwright install chromium
```

## Schritt 3: Konfiguration (Claude fragt ab)

Claude fragt:
1. **Dein Name** (wie soll Jarvis dich ansprechen?)
2. **Deine Stadt** (für Wetterdaten)
3. **Obsidian Vault Pfad** (z.B. `/Users/heinrich/Documents/MyVault`)
4. **Welche Apps beim Start öffnen?** (Obsidian, VS Code, andere?)
5. **Spotify Song-Link** (optional — wird beim Start abgespielt)

Claude schreibt dann `config.json` aus `config.json.example`.

## Schritt 4: API Keys (Heinrich trägt selbst ein)

Claude legt `.env` an (aus `.env.example`). Heinrich trägt folgende Keys selbst ein:
- `ANTHROPIC_API_KEY` — claude.ai/settings
- `ELEVENLABS_API_KEY` — elevenlabs.io/app → Developers → API Keys
- `YT_AGENT_TOKEN` — bereits im `.env.local` der Nova App

## Schritt 5: Health Check ausführen

```bash
cd tools/jarvis
source .venv/bin/activate
python health_check.py
```

Ergebnis wird angezeigt. Alle Checks sollten `pass` oder `warn` sein.

## Schritt 6: Server starten

```bash
cd tools/jarvis
source .venv/bin/activate
python server.py
```

Browser öffnen: `http://localhost:8000/ui`
Leertaste drücken und sprechen.

## Schritt 7: Auto-Start einrichten (optional)

Claude richtet einen macOS LaunchAgent ein, der `startup.py` beim Login startet.
Doppeltes Klatschen öffnet dann alle Apps + Jarvis automatisch.

---

## Troubleshooting

**"WebSpeech not supported"** → Chrome verwenden, nicht Safari/Firefox.

**"Server not reachable" im Browser** → `python server.py` läuft noch nicht.

**"mic error: not-allowed"** → macOS Systemeinstellungen → Datenschutz → Mikrofon → Chrome erlauben.

**Health Check zeigt fail:vps_ping** → VPS nicht erreichbar. SSH prüfen: `ssh root@187.127.70.15`

