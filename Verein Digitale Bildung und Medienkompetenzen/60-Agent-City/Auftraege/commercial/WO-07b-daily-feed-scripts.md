---
wo_id: WO-07b
titel: Daily-Feed-Video — daily-run.md + Persona-Builder-Prompt schreiben
pillar: commercial
model: sonnet
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/07_daily-feed-video.md
---

# WO-07b: Daily-Feed daily-run.md + Persona-Builder

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/07_daily-feed-video.md` — Manifest (Flow Phasen 3–6, Video-Gen-Details)

## Auftrag
Schreibe die beiden zentralen Auftragsdateien des Daily-Feed-Bürgers:
1. `daily-run.md` — headless Claude Code Auftrag der täglich ausgeführt wird (Datenquelle → Scene-Prompt → Higgsfield-MCP → MP4 → Notification).
2. `persona-builder.md` — interaktiver 6-Fragen-Prompt der CHARACTER_* Env-Variablen ermittelt.

Diese Dateien sind Markdown-Prompts die Claude Code headless liest — kein Python-Code.

## Schritte
1. `daily-run.md` (Pfad: `apps/nova/agents/city/citizens/daily-feed/daily-run.md`):
   - Schritt 1: Lies `data/source.json` (Schema: `{summary, metrics}`).
   - Schritt 2: Baue Scene-Prompt aus CHARACTER_* Env-Vars + Daten-Summary (max 500 Zeichen, kein Brand-Name — IP-Filter-Hinweis).
   - Schritt 3: Rufe Higgsfield MCP `generate_video` auf: model=seedance_2_0, aspect=9:16, duration=15, resolution=$HIGGSFIELD_RESOLUTION, generate_audio=true, reference_image=$CHARACTER_IMAGE_URL.
   - Schritt 4: Poll `job_status` bis done/failed. Bei `ip_detected`/`failed`: stop + Log-Eintrag.
   - Schritt 5: Download MP4 → `~/Movies/daily-feed-{YYYY-MM-DD}.mp4`.
   - Schritt 6: macOS Notification (osascript) + Log-Zeile in `logs/daily.log`.
   - WICHTIG: Namen splitten (Bsp: "Bit Tensor" nicht "BitTensor") um TTS-Aussprache zu fixen.
2. `persona-builder.md` (Pfad: `apps/nova/agents/city/citizens/daily-feed/persona-builder.md`):
   - 6 Fragen (eine nach der anderen, AskUserQuestion-Stil):
     1. CHARACTER_NAME (Anzeigename des Avatars)
     2. CHARACTER_DESCRIPTION (kurze Beschreibung, wer er ist)
     3. CHARACTER_VOICE (gender/accent/age/tone — Hinweis: MUSS in jedem Prompt stehen)
     4. CHARACTER_IMAGE_URL (Referenzbild-URL)
     5. CHARACTER_STYLE_PROMPT (einer von 7 Presets: Rooftop/Penthouse/Mountain/Library/Sci-fi/Medieval/Anime-Tea)
     6. CHARACTER_ACTION + CHARACTER_PERSONALITY (Cheerleader/Mentor/Smart-friend/Hype/Dry/Analyst)
   - Output: befülltes `.env`-Snippet zum Copy-Paste.

## Fertig wenn
- `daily-run.md` deckt alle 6 Schritte ab, referenziert nur ENV-Vars, keine hardcodierten Werte.
- `persona-builder.md` stellt alle 6 Fragen und gibt `.env`-Snippet aus.

## Output
- `apps/nova/agents/city/citizens/daily-feed/daily-run.md`
- `apps/nova/agents/city/citizens/daily-feed/persona-builder.md`

## Guardrails
- Kein echter API-Call, kein Video-Trigger. Nur Markdown-Prompt-Dateien schreiben. Secrets nur aus ENV-Vars. Kein Brand-Naming in Scene-Prompts (IP-Hinweis stehen lassen).
