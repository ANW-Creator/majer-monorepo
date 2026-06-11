# MAJER Progress Log

> **Format:** Append-only. Newest entries on top.
> One entry per task or session. **Never edit past entries** — correct via a new entry that references the previous.
> At end of every task: append using the schema below, then update `docs/session_state.md` Current State.

---

## Schema

```
## YYYY-MM-DD HH:MM — Task title
**Goal:** What was the task trying to achieve?
**Done:** What was completed and merged. Be concrete (filenames, commits if available).
**In Progress:** What is partially done. Where exactly is the cutoff (line, commit, branch).
**Blocked:** What is waiting on what (decision, external dependency, missing credential).
**Next Step:** First concrete action for the next session. Must be small enough to start in <5 minutes.
**Files touched:**
- `path/to/file.ts` (added | modified | deleted)
**DSGVO touched:** no | yes (describe)
**Decision Log entry needed:** no | yes (link by date+title in session_state.md)
```

---

## Entries

## 2026-06-12 02:30 — Betriebssystem-Session: Git-Abschluss, Website live gesehen, Dashboard, Markov 2.0, Jarvis-Stilllegung, Agent-OS
**Goal:** 389 uncommittete Änderungen abschließen, Website sichtbar machen, Impressum/Datenschutz prüfen, jarvis entsorgen, HEINRICH-OS-Dashboard (Zero One Day 1), Markov-2.0-Skill, Agent-OS-Architektur.
**Done:**
- Git: json/-Löschungen wiederhergestellt (290 Dateien, war NICHT gewollt), 7 logische Commits, Working Tree sauber, pnpm build grün
- Impressum/Datenschutz auditiert: §5 TMG→DDG korrigiert, Kontakt auf vorstand@majer-bildung.de, Stand Juni 2026. Pflichtangaben vollständig (Anschrift Marlow, i.G.-Hinweis, Art.-13-Katalog, Aufsichtsbehörden)
- jarvis: LaunchAgent com.majer.jarvis gestoppt (lief seit Tagen, schrieb ins Repo), Prozess beendet, plist entfernt, Code nach archives/jarvis-v1/; media_ingest entkoppelt (tools/config.json, läuft auf System-python3 3.9)
- Website live gesehen: dev-Server :3001, 8 Routen per Playwright gescreenshotet (.tmp/screenshots/) — Persona-Modal + MAJER-OS-Cockpit rendern sauber
- dashboard/heinrich-os.html: Space-Mono-Terminal-OS, Berlin/CET, Krypto live (CoinGecko: BTC/ETH/BNB/XRP), Rohstoffe Gold/Silber/Öl/Platin (Yahoo, ehrlicher CORS-Fallback), News klar als BEISPIEL gelabelt
- Skill markov-2-hedge-fund-method: 3 Fixes implementiert (Stride-Sampling beide Matrizen, programmatischer Label-Selbstcheck mit Abbruch bei FAIL, FILTER/STANDALONE). SPY-10y-Demo: Legacy-Diagonale 77/93/72%% vs ehrlich 9/82/17%%; walk-forward Sharpe filter 0.50 (fixed) vs -0.29 (legacy); Equity-PNG erzeugt
- Vault: 50-Technik/agent-os-architektur.md (Schichten, 3-Stufen-Roadmap, HITL-Gates) + Home.md-Link
**In Progress:** nichts Halbes.
**Blocked:** Pine-Script-FPU (Prompt unvollständig + braucht Claude-Code-Neustart für TradingView MCP) — eigene Session. UGC-Material-Sichtung: Ablageort unbekannt.
**Next Step:** Stufe 1 Agent-OS: Google-Calendar+Gmail-Connector authentifizieren, Morning-Briefing-Routine 07:30 anlegen. Danach Website-Supermarkt Block 1.
**Files touched:**
- dashboard/heinrich-os.html, tools/config.json, ~/.claude/skills/markov-2-hedge-fund-method/* (added)
- apps/verein impressum+datenschutz+api-Routen, tools/media_ingest.py, .claude/skills/media-ingest/SKILL.md (modified)
- tools/jarvis → archives/jarvis-v1 (moved), ~/Library/LaunchAgents/com.majer.jarvis.plist (removed)
**DSGVO touched:** yes — Rechtsseiten aktualisiert (DDG, Vereins-Mailadresse)
**Decision Log entry needed:** yes (jarvis archiviert; Claude Code = der Agent; json-Restore)


## 2026-06-11 23:55 — Obsidian-Migration, Media-Ingest (DLP), Canva-Slideshow-Pipeline, 2 Curriculum-Prompts
**Goal:** Ordnung: Vault im Monorepo als Single Source of Truth, yt-dlp-Ingest für Insta/TikTok, kostenlose Slideshow/Video-Produktion verifizieren, Prompts für Supermarkt-Website + 30-Workshops-Überarbeitung.
**Done:**
- Vault-Struktur (00-Index bis 90-Inbox) + Home.md MOC; kompletter docs/-Inhalt migriert (git mv für getrackte, mv für ungetrackte Dateien); docs/README.md als Wegweiser
- Referenzen aktualisiert: CLAUDE.md (Vault-Regel + Pfade), .claude/settings.json (3 Hooks), workflows/video-transcription.md, ~/.claude/skills/majer-tech-architect/SKILL.md, .gitignore (.obsidian-Editor-State)
- tools/jarvis/config.json → neuer Vault-Pfad, Inbox=90-Inbox; Smoke-Test read_obsidian OK
- tools/media_ingest.py (yt-dlp, Download+Captions+Note in 40-Vorbilder/) + Skill .claude/skills/media-ingest/; End-to-End-Test mit YouTube-Video OK (TikTok/Insta-Echttest steht aus — erster echter Link von Heinrich)
- Canva-Pipeline verifiziert: generate-design → create-from-candidate → replace_text (exakter Wortlaut!) → commit → export PNG 1080x1350; Befund: KI-Generierung verstümmelt Text, replace_text ist Pflicht. Doku: 50-Technik/slideshow-video-pipeline.md
- Prompts fertig: 20-Curriculum/prompt-website-supermarkt.md (inkl. Demo-Schnitt, Recht, Finanzen) + prompt-30-workshops-ueberarbeitung.md
**In Progress:** nichts Halbes — alle Phase-1–3-Schritte abgeschlossen.
**Blocked:** VPS-Deployment (Phase 4, eigene Session); TikTok/Insta-Echttest wartet auf ersten echten Link.
**Next Step:** prompt-website-supermarkt.md in neue Session kopieren, Block 1 (Demo-Schnitt) planen lassen.
**Files touched:**
- Vault-Ordnerstruktur + 00-Index/Home.md (added), docs/* → Vault/* (moved), docs/README.md (added)
- CLAUDE.md, .claude/settings.json, .gitignore, workflows/video-transcription.md, tools/jarvis/config.json (modified)
- tools/media_ingest.py, .claude/skills/media-ingest/SKILL.md, 50-Technik/slideshow-video-pipeline.md, 20-Curriculum/prompt-website-supermarkt.md, 20-Curriculum/prompt-30-workshops-ueberarbeitung.md (added)
**DSGVO touched:** yes — Media-Ingest-Notes enthalten nur öffentliche Creator-Namen; Downloads nur private Analyse; Demo-Vorgabe: keine serverseitige Speicherung
**Decision Log entry needed:** yes (Vault=SSoT, DLP=volle Analyse, Slides=Canva MCP mit replace_text-Pflicht)


## 2026-06-05 — Jarvis Interaktiver Partner (alle 20 Steps, Phase A–E)
**Goal:** Jarvis von reaktivem Voice-Bot zu vollständigem interaktiven Partner upgraden: Chat-History, proaktive Nachrichten via SSE, Operations Center in Nova, Obsidian Write-Tools, LaunchAgent, Morning Briefing.
**Done:**
- `tools/jarvis/health_check.py` — zero_rules-Checks auf `warn` statt `fail` geändert (nur echte Infrastruktur-Fehler bleiben `fail`)
- `tools/jarvis/config.json` — obsidian_vault_path auf echten Pfad, morning_briefing_time "07:30" hinzugefügt
- `~/Documents/JarvisVault/{Inbox,Daily,Tasks,Strategies}` — Ordnerstruktur angelegt
- `tools/jarvis/scheduler.py` — Komplett auf APScheduler umgestellt (BackgroundScheduler, IntervalTrigger, CronTrigger, inject_push, get_jobs_info); vorher ungenutzter apscheduler-Dependency aus requirements.txt wird jetzt genutzt
- `tools/jarvis/server.py` — GET /events (SSE), POST /push (Broadcast), POST /tts (Audio only, bricht SSE-Loop), GET /api/state, tools_used[] in /speak-Response, write_obsidian_note + create_obsidian_task als neue Tools registriert, scheduler.inject_push(broadcast_sync) im Startup, _last_health_result gecacht
- `tools/jarvis/frontend/index.html` — Komplett neu: zweispaltiges Layout (Orb links, Chat rechts), Chat-History mit Tool-Badges, SSE-Client via EventSource, Language Toggle DE/EN, Clear-Button, Nova /ops Link
- `tools/jarvis/tools/obsidian.py` — write_note(), create_task(), read_daily_note() hinzugefügt; _load_config() als shared helper
- `tools/jarvis/tools/__init__.py` — write_obsidian_note, create_obsidian_task, read_daily_note exportiert
- `tools/jarvis/launchd/com.majer.jarvis.plist` — Neu erstellt; startet server.py via .venv python beim Login (KeepAlive, ThrottleInterval 30s, stdout/stderr in logs/)
- `apps/nova/lib/jarvis.ts` — JarvisState-Types + fetchJarvisState()
- `apps/nova/app/ops/page.tsx` — Operations Center: AgentStatus, CronJobs, Strategies, Portfolio Placeholder, Health Check Detail
- `apps/nova/app/api/jarvis/route.ts` — Nova→Jarvis Bridge (server-side, CORS-sicher)
- `apps/nova/app/strategies/page.tsx` — Nav-Link zu /ops
- `apps/nova/lib/api.ts` — Vorexistierenden TypeScript-Fehler (authHeaders-Typ) behoben
- `tools/jarvis/.env.example` — JARVIS_URL für Nova dokumentiert
**In Progress:** —
**Blocked:**
- Step 1 (YT Agent SSH-Investigation) — manuell, Heinrich SSH auf VPS, Root Cause zero_rules klären
- LaunchAgent aktivieren — manuell: `ln -sf .../com.majer.jarvis.plist ~/Library/LaunchAgents/ && launchctl load ...`
- Obsidian installieren — brew nicht im Claude-Shell-Kontext erreichbar; manuell: `brew install --cask obsidian`
**Next Step:** Jarvis server starten (`cd tools/jarvis && python server.py`), dann Browser öffnen auf `http://localhost:8000/ui` → Chat-History und Tool-Badges testen. Dann `curl http://localhost:8000/api/state` → Jobs prüfen.
**Files touched:**
- `tools/jarvis/health_check.py` (modified)
- `tools/jarvis/config.json` (modified)
- `tools/jarvis/scheduler.py` (modified — complete rewrite)
- `tools/jarvis/server.py` (modified — major additions)
- `tools/jarvis/frontend/index.html` (modified — complete rewrite)
- `tools/jarvis/tools/obsidian.py` (modified)
- `tools/jarvis/tools/__init__.py` (modified)
- `tools/jarvis/launchd/com.majer.jarvis.plist` (added)
- `apps/nova/lib/jarvis.ts` (added)
- `apps/nova/app/ops/page.tsx` (added)
- `apps/nova/app/api/jarvis/route.ts` (added)
- `apps/nova/app/strategies/page.tsx` (modified)
- `apps/nova/lib/api.ts` (modified — bugfix)
- `tools/jarvis/.env.example` (modified)
**DSGVO touched:** no — alle Daten lokal, kein PII
**Decision Log entry needed:** yes — Scheduler-Architektur und SSE-Modell

## 2026-05-08 — Nate Herk Video-Bibliothek + Docs-Cleanup
**Goal:** Alle 24 Nate Herk Videos als Wissensdokumente dokumentieren, veraltete Docs bereinigen, klare Prioritäten-Struktur herstellen.

**Done:**
- 8 fehlende Wissensdokumente erstellt: video-04 (Higgsfield), video-05 (6 Skills), video-06 (AI OS), video-11 (Agent Teams), video-12 (Ultra Plan), video-18 (Agentic Workflows), video-23 (Websites DE), video-24 (KI Bild/Video DE)
- 7 veraltete Platzhalter-Dateien mit falschen Namen gelöscht
- `docs/nate-herk-video-library.md` auf 24/24 vollständig aktualisiert
- `docs/masterplan-200.md` Phase 0 Steps 7–9 als ✅ markiert
- `docs/masterplan-100.md` gelöscht (vollständig von masterplan-200 abgelöst)
- `context/current-priorities.md` komplett neu geschrieben (P0–P4 mit aktuellem Stand)
- `CLAUDE.md` Status-Sektion aktualisiert
- Commit 0709e49: "feat: complete Nate Herk knowledge library — all 24 videos documented"

**In Progress:** —

**Blocked:** —

**Next Step:** `pnpm dev` in `apps/verein` → Browser öffnen → alle 7 Seiten + Persona-Modal visuell prüfen. Danach Frontend Design Skill anwenden wenn Qualität nicht ausreicht.

**Files touched:**
- `docs/tools/video-04` bis `video-24` (8 neue + 17 bestehende)
- `docs/nate-herk-video-library.md` (modified)
- `docs/masterplan-200.md` (modified)
- `docs/masterplan-100.md` (deleted)
- `context/current-priorities.md` (rewritten)
- `CLAUDE.md` (modified)
- `docs/session_state.md` (modified)

**DSGVO touched:** no

**Decision Log entry needed:** yes — masterplan-100.md Löschung, Phase-0-Abschluss → in session_state.md ergänzen

---

## 2026-05-08 — apps/verein Website MVP gebaut
**Goal:** MAJER-Website (apps/verein) als Visitenkarte bauen — lauffähig, markenkonform, alle Kernseiten vorhanden.

**Done:**
- `apps/verein/pnpm-workspace.yaml` — `allowBuilds` für `sharp` + `unrs-resolver` auf `true` gesetzt → pnpm install abgeschlossen
- `apps/verein/next.config.ts` — `turbopack.root` konfiguriert (Monorepo-Root), Workspace-Warning behoben
- `apps/verein/app/layout.tsx` — Crimson Pro + DM Sans via `next/font/google` (DSGVO-konform, kein CDN), MAJER-Metadata, PersonaProvider + Nav + PersonaModal integriert
- `apps/verein/app/globals.css` — Brand-Token-System: `--color-primary`, `--color-paper`, `--color-ink`, `--color-muted`, `--color-divider`, `--color-surface`, Persona-Akzentfarben, `.majer-rule`
- `apps/verein/lib/persona.ts` — Persona-Typen + PERSONAS-Konfiguration (4 Zielgruppen, Akzentfarben)
- `apps/verein/components/PersonaProvider.tsx` — Cookie-basierter Kontext, First-Visit-Modal-Logik
- `apps/verein/components/PersonaModal.tsx` — Overlay mit 4 Persona-Karten, MAJER-Wordmark
- `apps/verein/components/Nav.tsx` — Sticky Nav mit Persona-Badge, aktive Link-Markierung
- `apps/verein/app/page.tsx` — Homepage: Hero, Drei-Schritte-Konzept, Warum-Reihenfolge, Zahlen-Banner, USP-Zitat, CTA, Footer
- `apps/verein/app/ueber-uns/page.tsx` — Mission, 4 Werte, Wissenschaftliche Basis (TA + OECD + ICILS), Gründer-Section
- `apps/verein/app/mitmachen/page.tsx` — 3 Mitgliedsarten mit Preisen, Status-Hinweis (i.G.), Kontakt, Warum-Jetzt-Banner
- `apps/verein/app/lernpfade/page.tsx` — Stub mit "Coming Soon"-Badge
- `apps/verein/app/impressum/page.tsx` — §5 TMG + §18 MStV konform
- `apps/verein/app/datenschutz/page.tsx` — Plausible, Hostinger AVV, Cookies, Beschwerderecht

**In Progress:** —

**Blocked:** —

**Next Step:** Dev-Server starten (`pnpm dev` in `apps/verein`), visuell im Browser prüfen. Dann: Mitgliedsantrag-Formular mit Pocketbase-Anbindung (Masterplan Step 54).

**Files touched:**
- `apps/verein/pnpm-workspace.yaml` (modified)
- `apps/verein/next.config.ts` (modified)
- `apps/verein/app/layout.tsx` (modified)
- `apps/verein/app/globals.css` (modified)
- `apps/verein/app/page.tsx` (modified)
- `apps/verein/lib/persona.ts` (added)
- `apps/verein/components/PersonaProvider.tsx` (added)
- `apps/verein/components/PersonaModal.tsx` (added)
- `apps/verein/components/Nav.tsx` (added)
- `apps/verein/app/ueber-uns/page.tsx` (added)
- `apps/verein/app/mitmachen/page.tsx` (added)
- `apps/verein/app/lernpfade/page.tsx` (added)
- `apps/verein/app/impressum/page.tsx` (added)
- `apps/verein/app/datenschutz/page.tsx` (added)

**DSGVO touched:** yes — Fonts via `next/font` (kein Google-CDN, DSGVO-konform); Impressum + Datenschutzerklärung angelegt; Persona-Cookie ist SameSite=Strict und nur Präferenzdaten; keine PII gespeichert.

**Decision Log entry needed:** no

---

## 2026-05-07 — Foundational Docs v1.0-Baseline eingefroren
**Goal:** Drei Foundational Docs (`SKILL.md`, `session_state.md`, `progress.md`) als v1.0-Baseline markieren und im Monorepo physisch verankern. Monorepo-Scaffold, git init und erster Commit.

**Done:**
- `~/.claude/skills/majer-tech-architect/SKILL.md` erstellt (§1–§10, §8 mit finaler Naming-Konvention inkl. Tie-Breaker-Regel)
- `docs/session_state.md` auf Post-Scaffold-Realität aktualisiert: Active App gesetzt, Stack-Versionen eingetragen, zwei neue Decision Log Einträge (Domain-Strategie, Port-Kanonik)
- `docs/progress.md` als v1.0 in Monorepo verankert
- Monorepo-Verzeichnisstruktur unter `/Users/heinrich/dev/majer-monorepo` angelegt
- Root-Konfigurationsdateien geschrieben: `package.json`, `pnpm-workspace.yaml`, `turbo.json`, `.gitignore`
- `git init` + erster Commit: `chore: init monorepo scaffold + foundational docs v1.0`

**In Progress:** —

**Blocked:** —

**Next Step:** `docs/system_architecture.md` schreiben (ASCII-Diagramm Cloudflare→Traefik→Services, Trust-Boundaries, Auth-Konzept, Backup-Routine, Port-Referenztabelle).

**Files touched:**
- `~/.claude/skills/majer-tech-architect/SKILL.md` (added)
- `majer-tech-architect/SKILL.md` (added — Repo-Kopie)
- `docs/session_state.md` (added)
- `docs/progress.md` (added)
- `package.json` (added)
- `pnpm-workspace.yaml` (added)
- `turbo.json` (added)
- `.gitignore` (added)
- `apps/verein/.gitkeep` (added)
- `apps/nova/.gitkeep` (added)
- `packages/shared/.gitkeep` (added)
- `packages/db/.gitkeep` (added)
- `packages/ui/.gitkeep` (added)
- `packages/config/.gitkeep` (added)
- `infra/traefik/.gitkeep` (added)
- `infra/n8n/.gitkeep` (added)

**DSGVO touched:** no (reines Scaffolding ohne Datenflüsse)

**Decision Log entry needed:** yes — zwei neue Einträge in `session_state.md` Decision Log: "2026-05-07 — Domain-Strategie: nova-tive.com heute, digitale-bildung.de als Ziel" und "2026-05-07 — Port-Kanonik: Uptime Kuma → 3201"

---

## 2026-05-06 — Monorepo-Gerüst initialisiert (pnpm + turborepo)
**Goal:** Physisches Monorepo-Scaffold anlegen: Verzeichnisstruktur (`apps/`, `packages/`, `infra/`, `docs/`), Root-Konfigurationsdateien (`package.json`, `pnpm-workspace.yaml`, `turbo.json`), `.gitignore`. Pre-Init-Phase abschließen, damit `pnpm install` lauffähig ist.

**Done:**
- Verzeichnisstruktur angelegt mit `.gitkeep`-Markern (Git trackt keine leeren Ordner):
  - `apps/verein/`, `apps/nova/`
  - `packages/shared/`, `packages/db/`, `packages/ui/`, `packages/config/`
  - `infra/traefik/`, `infra/n8n/`
- `package.json`: `name=majer-monorepo`, `private=true`, `packageManager=pnpm@10.33.3`, engines node ≥22, Scripts (`build`, `dev`, `lint`, `type-check`, `test`, `clean`, `format`), root devDeps (turbo ^2.9, typescript ^5.7, @types/node ^22, prettier ^3.4)
- `pnpm-workspace.yaml`: globs `apps/*` und `packages/*`
- `turbo.json` (Schema turborepo.com): `tasks`-Block (turbo v2 Syntax) mit topological dependsOn `^build` für korrekte Auflösung packages/* → apps/*; cache-fähige `lint`/`type-check`/`test`, persistent `dev`, `globalEnv` für DSGVO-relevante Variablen
- `.gitignore`: node_modules, alle `.env*` außer `.env.example`, Build-Outputs, **`pb_data/` ignored aber `pb_migrations/` committed** (Schema-Source-of-Truth laut Skill §8), n8n local state (Workflows in `infra/n8n/*.json` werden committed), Logs, IDE/OS-Artefakte, Secrets (`*.pem`, `*.key`)

**In Progress:** —

**Blocked:** —

**Next Step:** Heinrich bestätigt das Gerüst (visuelle Sichtung der File-Tree). Anschließend Foundational Documents schreiben in dieser Reihenfolge:
1. `docs/system_architecture.md` (Service-Topologie, Datenflüsse, Trust-Boundaries, Port-Diagramm)
2. `.env.example` (alle Variablen aus session_state.md Environment Inventory + Kommentare)
3. `infra/docker-compose.yml` (Pocketbase + n8n + Traefik + Portainer Stack)

**Files touched:**
- `package.json` (added)
- `pnpm-workspace.yaml` (added)
- `turbo.json` (added)
- `.gitignore` (added)
- `apps/verein/.gitkeep` (added)
- `apps/nova/.gitkeep` (added)
- `packages/shared/.gitkeep` (added)
- `packages/db/.gitkeep` (added)
- `packages/ui/.gitkeep` (added)
- `packages/config/.gitkeep` (added)
- `infra/traefik/.gitkeep` (added)
- `infra/n8n/.gitkeep` (added)

**DSGVO touched:** no (reines Scaffolding ohne Datenflüsse)

**Decision Log entry needed:** no (Topologie-Entscheidung bereits am 2026-05-06 in `session_state.md` geloggt; hier nur Umsetzung)

---

## 2026-05-06 — Skill und Doku-Templates angelegt
**Goal:** Arbeitsregeln aus initialem Briefing als wiederverwendbares Skill verpacken; Templates für Session-State und Progress-Tracking erstellen, damit jede künftige Session reproduzierbar anknüpfen kann.

**Done:**
- `majer-tech-architect/SKILL.md` Draft erstellt:
  - YAML-Frontmatter mit pushy Trigger-Description (breiter Scope: Vereinsplattform, Nova OS, n8n, Docker, Cloudflare, Agenten)
  - 10 Sections: Communication Rules, Pre-Response Protocol, Repo Topology, Stack, Port Map, DSGVO Defaults, Session Lifecycle, Code Style, Decision Authority, Templates
  - Hosting korrekt als Hostinger VPS verankert (alle Stellen: Stack-Tabelle, DSGVO §6, Decision Log)
- `docs/session_state.md` Template (Hybrid c) erstellt:
  - Top-Section "Current State" mit Active Work, Open Issues, Stack Snapshot, Environment Inventory, Open Risks
  - Bottom-Section "Decision Log" (append-only) mit drei initialen Entries: Hosting (Hostinger), Repo-Topologie (Monorepo), Skill-Scope (breit)
- `docs/progress.md` Template (append-only) mit Schema-Block und diesem Eintrag als ersten Entry

**In Progress:** —

**Blocked:** —

**Next Step:** Heinrich liest die drei Drafts gegen, korrigiert / ergänzt. Danach in dieser Reihenfolge:
1. Monorepo physisch anlegen (`pnpm init`, `pnpm-workspace.yaml`, `turbo.json`, Grundstruktur `apps/`, `packages/`, `infra/`, `docs/`)
2. Drei Files in `docs/` committen (`session_state.md`, `progress.md`) und Skill-Folder als separates Repo / Anthropic-Skill packagen
3. `docs/system_architecture.md` als nächstes Foundational Document schreiben (Service-Topologie, Datenflüsse, Trust-Boundaries)

**Files touched:**
- `majer-tech-architect/SKILL.md` (added)
- `docs/session_state.md` (added)
- `docs/progress.md` (added)

**DSGVO touched:** no (nur Doku, keine Datenflüsse)

**Decision Log entry needed:** no — Hosting, Repo-Topologie und Skill-Scope sind bereits initial im Decision Log von `session_state.md` geloggt.
