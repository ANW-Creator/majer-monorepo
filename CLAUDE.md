# CLAUDE.md — Projekt-Kontext für Claude Code
<!-- Layer 1: Immer geladen. Kurz halten. Details im Vault und SKILL.md -->

## Was ist dieses Projekt?
Monorepo für den gemeinnützigen Verein **MAJER Digitale Bildung & Medienkompetenzen e.V.**
Zwei Apps: `verein` (öffentliche Website + Member Portal) und `nova` (interne Tools).

## Wissens-Vault (Obsidian) — Single Source of Truth
Alles Wissen liegt im Obsidian-Vault: `Verein Digitale Bildung und Medienkompetenzen/`
(Kurzform in diesem Dokument: **Vault/**). `docs/` ist migriert und leer (siehe docs/README.md).

**Regel:** Nicht massenhaft Dateien in den Kontext laden. Stattdessen:
1. `Vault/00-Index/Home.md` lesen (Index aller Bereiche)
2. Gezielt EINE relevante Datei öffnen
3. Neues Wissen als Note in den passenden Bereich schreiben (`90-Inbox/` wenn unklar)

Bereiche: `10-Verein/` (Recht, Förderung, Brand) · `20-Curriculum/` (30 Workshops, 5 Säulen) · `30-Content-Studio/` (Social Media) · `40-Vorbilder/` (DLP-Analysen) · `50-Technik/` (Architektur, session_state, progress)

## Stack
- **pnpm 10.33.3** + **Turborepo** (Monorepo)
- **Next.js 15** App Router + **TypeScript strict**
- **Pocketbase 0.22.x** (Backend, Auth, DB — niemals öffentlich exposen)
- **n8n** (Workflows, E-Mail via SMTP)
- **Traefik v3** (Reverse Proxy, Let's Encrypt via Cloudflare DNS)
- **Docker + docker-compose** (Deployment auf Hostinger VPS)

## Naming Convention (§8)
Erscheint der Begriff im deutschen Vereinsrecht (BGB, VereinsG, DSGVO)? → **Deutsch**
Sonst → **Englisch**
Beispiele: `mitgliedsantrag.ts`, `lernpfad.ts` | `apiHandler.ts`, `useAuth.ts`

## Ports (kanonisch)
| Service | Port |
|---|---|
| apps/verein (Next.js) | 3001 |
| apps/nova (Next.js) | 3002 |
| Uptime Kuma | 3201 |
| n8n | 5678 |
| PB Admin | 8090 (intern, 127.0.0.1 only) |
| Portainer | 9000 |
| Traefik Dashboard | 8081 |

## Absolute Verbote
- `localStorage` für Auth-Tokens
- PB-Admin extern exposen (kein Traefik-Label)
- `.env`-Werte hardcoden
- `any` oder `@ts-ignore` in TypeScript

## Persona-System (apps/verein)
4 Zielgruppen: Schüler, Student, Lehrer, Förderer
Akzentfarben: blue-500, violet-500, teal-500, amber-500
Switch: Modal beim ersten Besuch, Cookie-Persistenz

## Status (2026-05-08 — Phase 0 fast komplett)
- Monorepo-Scaffold: ✅
- Foundational Docs (SKILL.md, session_state, progress, system_architecture): ✅
- Infra-Files (docker-compose, traefik.yml): ✅
- Brand Identity: ✅ (Vault/10-Verein/brand-identity.md)
- 1000-Fragen-Konzept: ✅ (Vault/20-Curriculum/1000-fragen.md, 30 Seed-Fragen)
- n8n Workflow-Katalog: ✅ (Vault/50-Technik/n8n-workflow-library.md)
- Nate Herk Video-Bibliothek: ✅ (28 Wissensdokumente, Vault/50-Technik/tools/)
- Video-Transkriptions-Pipeline: ✅ (tools/extract_video_captions.py)
- Self-Checking Hooks: ✅ (.claude/settings.json)
- apps/verein MVP (7 Seiten, Persona-System, Brand): ✅ — noch nicht visuell getestet
- VPS SSH-Inspektion + Deployment: 🔲 — nächste konkrete Aufgabe
- Mitgliedsantrag-Formular (Pocketbase): 🔲
- Logo + Stempel (Canva MCP): 🔲
- Self-Audit Skill + Wöchentlicher Health-Check Cron: 🔲

## Wo mehr steht
- `Vault/00-Index/Home.md` — **Einstiegspunkt, Index aller Wissensbereiche**
- `context/current-priorities.md` — geordnete P0/P1/P2/P3 Aufgabenliste
- `Vault/10-Verein/masterplan-200.md` — vollständiger Masterplan (200 Schritte, 12 Phasen)
- `Vault/50-Technik/session_state.md` — aktueller Stand + Decision Log
- `Vault/50-Technik/website-plan.md` — Website-Anforderungen
- `Vault/50-Technik/system_architecture.md` — Infra-Diagramm
- `Vault/10-Verein/brand-identity.md` — Farben, Typo, Logo, Email, Stempel
- `Vault/30-Content-Studio/nate-herk-video-library.md` — Video-Wissensdokumente
- `~/.claude/skills/majer-tech-architect/SKILL.md` — operative Regeln §1–§10
