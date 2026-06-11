# Video 26 — Jarvis: Persönlicher KI-Assistent (Architektur-Referenz)

**Video-ID:** XsceN-hEit4
**URL:** https://youtu.be/XsceN-hEit4
**Sprache:** de
**Kanal:** Julian Ivanov (DE-Creator)

---

## Kernthese

Jarvis ist ein lokaler, sprachgesteuerter KI-Assistent der beim PC-Start automatisch hochfährt, durch doppeltes Klatschen aktiviert wird, und dann im Gespräch Tools ausführt: Browser steuern, Bildschirm auslesen, im Internet recherchieren, Obsidian lesen. Alles lokal, kein Cloud-Dienst außer Claude Haiku + 11 Labs.

---

## Genaue Architektur aus dem Video

```
[Doppeltes Klatschen]
        ↓
[startup.py] öffnet: Spotify, VS Code+Claude Code, Obsidian, Chrome(Jarvis)
        ↓
[Chrome Browser — WebSpeech API]
Sprachaufnahme → Text (kostenlos, kein Whisper, kein Install)
        ↓
[FastAPI Server — lokal Port 8000]
Empfängt Text → System-Prompt + User-Message → Anthropic API
        ↓
[Claude Haiku] (schnell, $1/$3 pro 1M Tokens)
Entscheidet: direkte Antwort ODER Tool-Call
        ↓
[Tools]
├── Playwright (Browser steuern, scrapen)
├── Screenshot + Claude Vision (Bildschirm lesen)
└── Python subprocess (Programme starten)
        ↓
[11 Labs TTS] (Felix Serenitas Stimme, 10k Credits/Monat free)
Text → Audio → zurück an Chrome → abgespielt
```

---

## Tech-Stack (pinned aus Video)

| Komponente | Tool | Version/Kosten |
|---|---|---|
| Voice Input | Chrome WebSpeech API | Kostenlos, eingebaut |
| Server | FastAPI (Python) | Lokal |
| Brain | Claude Haiku (`claude-haiku-4-5-20251001`) | $1 Input / $5 Output per 1M |
| Voice Output | 11 Labs TTS | 10k Credits/Monat free, $5 = 30k |
| Browser Control | Playwright | Open Source, Microsoft |
| Screen Reading | Screenshot + Claude Vision | Anthropic API |
| Trigger | Double-Clap Python Script | Hört auf hohe Frequenzen |
| Memory | Obsidian Vault (Inbox-Ordner, Pfad als Config) | Nur Dateisystem |
| Config | `config.json` (Name, Stadt, Obsidian-Pfad, Apps) | Lokal |

---

## Persönlichkeit / System-Prompt

- Sarkastisch, direkt, loyal
- Ansprechform: "Sir" oder Vorname
- Wetterdaten aus Stadt (config)
- Liest jeden Morgen Tasks aus Obsidian Inbox
- Antwortet kurz (2-3 Sätze) — er spricht, schreibt nicht

---

## Startup-Verhalten

1. PC-Start → Python Script läuft automatisch über Task Manager (Windows) / launchd (Mac)
2. Script überwacht Mikrofon, wartet auf zwei kurze Klatscher im Abstand
3. Bei Trigger: öffnet konfigurierte Apps in konfigurierte Bildschirm-Positionen
4. Öffnet Jarvis-Browser-Tab automatisch

---

## Unterschied zu ChatGPT/n8n

- Kein SaaS, alles lokal außer AI-API
- Reaktiv (wartet auf Clap) statt immer lauschend
- Obsidian als "Second Brain" — kein Datenbank-Overkill
- Tool-Erweiterbarkeit durch Claude Code selbst

---

## Relevanz für Heinrich / Aufgabenstellung an Claude (Self-Task)

**Implementierung in `/Users/heinrich/dev/majer-monorepo/tools/jarvis/`:**

1. `server.py`: FastAPI lokal, Claude Haiku, Tool-Routing
2. `tools/strategies.py`: Ruft `http://187.127.70.15:8001/strategies` auf → Handelsregeln als Tool-Output
3. `tools/browser.py`: Playwright für Browser-Steuerung
4. `tools/screen.py`: Screenshot + Vision
5. `tools/obsidian.py`: Liest Obsidian Vault (Pfad aus config.json)
6. `tools/search.py`: Web Search
7. `frontend/index.html`: Chrome UI, WebSpeech, AudioPlayback, Jarvis-Ball
8. `startup.py`: Double-Clap + App-Launcher (macOS kompatibel)
9. `health_check.py`: Self-Validation — VPS alive, Datenqualität, API-Keys valid
10. `scheduler.py`: Cron-artiger Scheduler für Health Checks + Strategie-Refresh
11. `SETUP.md`: Claude Code Onboarding (fragt Name, Obsidian-Pfad, Spotify-Link, Apps)

**YT Strategy Agent ist Tool #3** in diesem System. Jarvis fragt den VPS und gibt die Trading-Regeln als Kontext an Claude Haiku weiter.

