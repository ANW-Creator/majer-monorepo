# MAJER Vault — Home

Single Source of Truth für alles Wissen des Vereins. Migriert aus `docs/` am 2026-06-11.
Regel für Claude: Hier nachschlagen statt Dateien massenhaft in den Kontext laden. Erst Index lesen, dann gezielt eine Datei öffnen.

## Bereiche

### [[10-Verein]] — Verein, Recht, Förderung
- [[masterplan-200]] — vollständiger Masterplan (200 Schritte, 12 Phasen)
- [[foerderung-pipeline]] — Förderanträge und Fristen
- [[vereins-planung-fragen]] — strategische Fragen
- [[dsgvo-checkliste]] — Datenschutz-Pflichten
- [[email-vorlagen]] — externe Kommunikation
- [[usp-konkurrenzanalyse]] — Positionierung
- [[brand-identity]] — Farben (#1a3d4d), Typo (Crimson Pro + DM Sans), Logo (Canva DAHKrA6cXUk)
- `legal/` — Vollmachten und Dokumente
- `briefings/` — Pitch-HTMLs (Senat, Förderer)

### [[20-Curriculum]] — Inhalte, Workshops, Pädagogik
- [[curriculum-5-saeulen]] — **die 30 Workshops (W1–W30)**, 5 Säulen der Mündigkeit
- [[curriculum-level-0]] / [[curriculum-level-1]] / [[curriculum-level-2]] — ausgearbeitete Level
- [[1000-fragen]] — Fragenkonzept
- [[fragen-inspirationen-f001-f150]] — Curriculum-Identität (höchste Priorität, nie löschen)
- [[bibliothek-der-muendigkeit]] — Quellenbibliothek
- [[chat-erkenntnisse-2025]] — gesammelte Erkenntnisse
- [[prompt-website-supermarkt]] — fertiger Claude-Prompt: spielerische Supermarkt-Website (Demo-Schnitt, 7 Blöcke inkl. Recht + Finanzen)
- [[prompt-30-workshops-ueberarbeitung]] — fertiger Claude-Prompt: Curriculum-Überarbeitung (Kompetenz-Raster, Narrative vor TA)

### [[30-Content-Studio]] — Social Media, Marketing
- [[content-formate]] — Formate und Serien
- [[nate-herk-video-library]] — Index der 24+ Video-Wissensdokumente
- [[youtube-playlists]] — Playlists
- `marketing/` — Onepager, Command Center
- `nate-herk-urls.txt` — Quell-URLs für Transkriptions-Pipeline

### [[40-Vorbilder]] — DLP-Inbox (Insta/TikTok-Analysen)
Automatisch befüllt durch `tools/media_ingest.py`: pro Link eine Analyse-Note (Hook, Format, CTA, Warum-es-funktioniert).

### [[50-Technik]] — Architektur, Infra, Wissensdokumente
- [[system_architecture]] — Infra-Diagramm (VPS, Traefik, Pocketbase, n8n)
- [[session_state]] — aktueller Stand + Decision Log
- [[progress]] — Fortschritts-Log
- [[website-plan]] — Website-Anforderungen
- [[api-design]] / `openapi.yaml` — API
- [[n8n-workflow-library]] — Workflow-Katalog
- [[security-audit]] — Sicherheits-Befunde
- [[slideshow-video-pipeline]] — verifizierter Canva-Workflow, kostenlose KI-Bilder, FFmpeg-Video-Weg
- [[agent-os-architektur]] — EIN Agent für alles: Schichten, 3-Stufen-Roadmap, HITL-Gates
- `tools/` — 28 Video-Wissensdokumente (video-01 bis video-27 + video-creation/)
- `jarvis/`, `nova/`, `assets/`

### [[60-Agent-City/index|60-Agent-City]] — Agenten-Stadt
- [[60-Agent-City/index|index]] — Einstieg, Säulen und Regeln
- `Verein/` — gemeinnützige Bürger und Vereinswissen
- `Commercial/` — kommerzielle Bürger, UGC und Kunden-/Produktarbeit
- `Trading/` — Trading-Research, Signal-Agenten, Backtests, Gates
- `Infra/` — Orchestrierung, Memory, Eventbus, Scheduler, Secrets-Grenzen

### [[90-Inbox]] — Unsortiertes
Eingang für neue Notizen. Wöchentlich leeren und einsortieren.

## Außerhalb des Vaults (bewusst)
- `context/` — me.md, work.md, goals.md, voice.md (Claude-Kontext, bleibt im Repo-Root)
- `infra/` — docker-compose, Traefik (Code, kein Wissen)
- `tools/` — Python-Tools (extract_video_captions.py, media_ingest.py, jarvis/)
- Secrets/.env — NIEMALS in den Vault (DSGVO + Sicherheit)
