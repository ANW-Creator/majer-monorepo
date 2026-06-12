---
wo_id: WO-07a
titel: Daily-Feed-Video — Env-Setup (.env.example + Higgsfield MCP Installations-Anleitung)
pillar: commercial
model: sonnet
hitl: approve
risk: none
status: offen
quelle: apps/nova/agents/city/07_daily-feed-video.md
---

# WO-07a: Daily-Feed-Video Env-Setup

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/07_daily-feed-video.md` — Manifest (Flow, Deps, Env-Variablen)

## Auftrag
Erstelle den Scaffold-Ordner und alle Konfigurationsdateien für den Daily-Feed-Video-Agenten. Dieser Agent generiert täglich ein 15-Sekunden-Video via Higgsfield MCP aus einer konfigurierbaren Datenquelle. Dieser WO deckt AUSSCHLIESSLICH Setup-Files — kein Python-Code, keine Videogenerierung.

## Schritte
1. Erstelle Verzeichnisstruktur `apps/nova/agents/city/citizens/daily-feed/`:
   ```
   citizens/daily-feed/
   ├── .env.example
   ├── soul.md
   ├── data/source.json.example
   └── README.md
   ```
2. `.env.example` muss enthalten (keine echten Werte, nur Platzhalter-Kommentare):
   - `ANTHROPIC_API_KEY=`
   - `CHARACTER_NAME=`, `CHARACTER_DESCRIPTION=`, `CHARACTER_VOICE=`, `CHARACTER_IMAGE_URL=`, `CHARACTER_STYLE_PROMPT=`, `CHARACTER_ACTION=`, `CHARACTER_PERSONALITY=`
   - `YOUTUBE_CHANNEL_ID=` (getrennt von Verein-Channel)
   - `HIGGSFIELD_RESOLUTION=720` (480/720/1080 — Kosten-Hinweis im Kommentar: 1080p ~$11/Video)
   - `DATA_SOURCE=portfolio` (Optionen: portfolio/weather/inbox/kpis/health/rss/custom)
3. `data/source.json.example`: Schema `{"summary": "...", "metrics": {}}` mit Beispieldaten.
4. `soul.md`: Minimal-Persona für den Daily-Feed-Bürger (Typ: Worker, Vorgesetzter: social-orchestrator, Mandat: täglich 1 Video, kein Publish ohne HITL).
5. `README.md`: Installations-Reihenfolge (node20 → Anthropic key → Higgsfield MCP install → YT-Channel → .env befüllen → WO-07b für Scripts).

## Fertig wenn
- Alle 4 Dateien existieren, `.env.example` enthält alle Variablen mit erklärenden Kommentaren.
- Keine echten Credentials enthalten.

## Output
- `apps/nova/agents/city/citizens/daily-feed/.env.example`
- `apps/nova/agents/city/citizens/daily-feed/soul.md`
- `apps/nova/agents/city/citizens/daily-feed/data/source.json.example`
- `apps/nova/agents/city/citizens/daily-feed/README.md`

## Guardrails
- Keine echten API-Keys. Kein Netzwerk-Call. Kein Video-Generation-Trigger. Nur Scaffold.
