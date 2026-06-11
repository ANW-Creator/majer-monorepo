# MAJER Session State

> **Format:** Hybrid.
> **Top — "Current State":** snapshot of right-now reality. Overwritten every session.
> **Bottom — "Decision Log":** append-only. Never edit past entries. Correct via a new entry that references the old one.
> Update this file at the end of every task, after `docs/progress.md`.

---

## Current State

**Last updated:** 2026-06-12 by Claude (Session: Betriebssystem — Git-Abschluss, Dashboard, Markov 2.0)
**Active branch:** `main` (Working Tree sauber, 7 Commits heute)
**Active systems:** Vault + media_ingest (entkoppelt) + dashboard/heinrich-os.html + Skill markov-2-hedge-fund-method
**Active milestone:** Agent-OS Stufe 1 (Calendar/Gmail + Morning Briefing) → dann Website-Supermarkt Block 1

### Active Work
Alles committet. Website auf :3001 verifiziert (8 Routen-Screenshots). jarvis vollständig still
(LaunchAgent weg, archives/jarvis-v1). HEINRICH-OS-Dashboard live mit CoinGecko. Markov 2.0
installiert + SPY-Demo gelaufen. Agent-OS-Architektur dokumentiert (50-Technik/agent-os-architektur.md).

**Nächste konkrete Aufgabe:**
1. Google Calendar + Gmail Connector authentifizieren → Morning-Briefing-Routine (07:30) anlegen
2. Website-Supermarkt: Vault/20-Curriculum/prompt-website-supermarkt.md → Block 1 planen
3. Pine-Script-FPU: vollständigen Prompt in frischer Session senden (MCP-Install + Neustart nötig)

### Open Issues
- AVV-Status mit Hostinger ausstehend (Recht) — Hinweis steht in Datenschutzerklärung
- Vereinssitz Berlin offen (Impressum nutzt Marlow + "Tätigkeitsschwerpunkt Berlin" — korrekt solange i.G.)
- VPS-Deployment Phase 4 (SSH-Inspektion zuerst); Cloudflare DNS nova-tive.com offen
- TikTok/Insta-Echttest media_ingest ausstehend (Instagram ggf. --cookies-browser chrome)
- faster-whisper optional nicht installiert (Videos ohne Captions → kein Transkript)
- UGC-Material für Fremde (Bilder/Accounts): Ablageort von Heinrich erfragen
- archives/jarvis-v1/.venv defekt durch Verschiebung (Shebangs) — Playwright weiter nutzbar via `.venv/bin/python -m`


### Stack Snapshot
<!-- Pin current versions of critical dependencies. Update on every upgrade. -->
| Component | Version | Notes |
|---|---|---|
| Pocketbase | 0.22.x | latest stable bei Init |
| Next.js | 16.x | App Router |
| React | 19.x | — |
| TypeScript | ^5.7.0 | strict mode |
| Tailwind CSS | v4 | — |
| n8n | aktuell stabil | self-hosted via Docker |
| Traefik | v3 | Reverse-Proxy |
| Node | ≥22.0.0 | engines-Pin in root `package.json` |
| pnpm | 10.33.3 | workspace-Modus |
| turborepo | ^2.9.0 | build cache |
| Docker | aktuell stabil | Hostinger VPS |

### Environment Inventory
<!-- Which .env vars are set in which environment. Names only — never values. -->
| Variable | local | staging | production | Notes |
|---|---|---|---|---|
| `POCKETBASE_URL` | ⬜ | ⬜ | ⬜ | Verein backend |
| `POCKETBASE_ADMIN_EMAIL` | ⬜ | ⬜ | ⬜ | Init only |
| `N8N_WEBHOOK_SECRET` | ⬜ | ⬜ | ⬜ | Shared secret n8n ↔ apps |
| `N8N_BASIC_AUTH_USER` | ⬜ | ⬜ | ⬜ | n8n admin |
| `CLOUDFLARE_API_TOKEN` | ⬜ | ⬜ | ⬜ | Scoped: DNS edit only |
| `TRAEFIK_DASHBOARD_AUTH` | ⬜ | ⬜ | ⬜ | htpasswd hash |
| `DOMAIN` | ⬜ | ⬜ | ⬜ | digitale-bildung.de (Platzhalter bis Kauf) |

### Open Risks
<!-- DSGVO, security, or operational risks currently accepted but tracked. -->
- **AVV Hostinger:** noch nicht verifiziert. Bis dahin: keine personenbezogenen Daten produktiv speichern.
- **Backup-Strategie:** noch nicht definiert (Pocketbase-DB, n8n-Workflows, Uploads).
- **Recovery-Zeit:** ohne Backup-Konzept derzeit nicht garantierbar.
- **VPS Existing Services:** n8n, Portainer, postgres, Uptime Kuma (Port 3001 ← Konflikt!), openclaw laufen bereits — Proxy-Status und Port-Belegung vor Traefik-Deployment prüfen.

---

## Decision Log

<!--
APPEND-ONLY. Newest entries on top, directly below this comment.
Schema:

### YYYY-MM-DD — Decision Title
**Context:** Why was a decision needed?
**Options considered:**
1. Option A — pro / con
2. Option B — pro / con
**Decision:** What was chosen.
**Rationale:** Why this option won.
**Consequences:** What this commits us to. What it forecloses.
**Reversibility:** trivial | moderate | hard
**DSGVO impact:** none | yes (describe)
-->

### 2026-06-05 — Jarvis Scheduler: APScheduler BackgroundScheduler (statt threading.Thread)
**Context:** scheduler.py verwendete `threading.Thread + time.sleep(3600)`. Morning Briefing (Step 19) und /api/state (Job-Metadaten für Step 7) sind damit nicht implementierbar. APScheduler war bereits in requirements.txt vorhanden, aber ungenutzt.
**Options considered:**
1. threading.Thread erweitern — time-based scheduling nachbauen, fragil und nicht serialisierbar
2. **APScheduler BackgroundScheduler** — gewählt: CronTrigger, IntervalTrigger, get_jobs(), max_instances, Timezone-Support
3. asyncio-basierter Scheduler — würde komplette async-Migration von Tool-Dispatch erfordern
**Decision:** APScheduler BackgroundScheduler mit inject_push() Dependency Injection.
**Rationale:** Bereits in requirements.txt, thread-safe mit FastAPI, gibt serialisierbare Job-Metadaten zurück, unterstützt CronTrigger für 07:30-Briefing, max_instances=1 verhindert Job-Overlap bei langsamem Health-Check.
**Consequences:** scheduler.py ist jetzt eine eigenständige Komponente mit klarer API (start, get_jobs_info, inject_push). server.py ist der Orchestrator. Keine zirkulären Imports.
**Reversibility:** moderate
**DSGVO impact:** none

### 2026-06-05 — SSE-Architektur: asyncio.Queue per Client + /tts Endpoint
**Context:** Proaktive Nachrichten (Scheduler→Browser) erfordern Server-Push. Design-Entscheidung: SSE vs. WebSockets vs. Polling.
**Options considered:**
1. Polling — hohe Last, schlechte Latenz
2. WebSockets — bidirektional, aber /speak ist bereits der Sprach-Kanal; zwei konkurrierende Kanäle
3. **SSE (EventSource)** — gewählt: unidirektional, auto-reconnect, natürlich in FastAPI StreamingResponse
**Decision:** SSE mit asyncio.Queue pro Client, call_soon_threadsafe für Scheduler-Thread, separater POST /tts Endpoint für Audio-Abruf.
**Rationale:** Trennung von POST /push (Broadcast) und POST /tts (Audio-only) bricht den SSE→push→SSE Infinite Loop, der bei naiver Implementierung entstanden wäre.
**Consequences:** Zwei Requests pro proaktiver Nachricht im Browser (SSE event + /tts). Akzeptabler Kompromiss gegenüber Audio-Bytes in SSE-Events.
**Reversibility:** trivial
**DSGVO impact:** none

### 2026-05-07 — Brand-Richtung: Papier/Intellektuell (#1a3d4d)
**Context:** Repo enthielt zwei konkurrierende visuelle Identitäten: index.html (Gold #c9a84c auf Dunkel) und die 4 Briefing-Dokumente (Blau-Grün #1a3d4d auf warmem Papier). Entscheidung war notwendig.
**Options considered:**
1. Gold/Dunkel (index.html) — hochwertiger, creator-ready, aber nicht stiftungsreif
2. **Papier/Intellektuell (Briefing-Stil)** — gewählt: stiftungsreif, bildungsnah, seriös
3. Neues System von Null — unnötig, da Briefing-Stil bereits erprobt und gut
**Decision:** Blau-Grün #1a3d4d, Crimson Pro Serif, warmes Papier-Weiß #fdfcf8 als Basis-Brand.
**Rationale:** 4 HTML-Artefakte zeigen bereits konsistente Anwendung. Stiftungen und Bildungspartner haben eher klassisch-ruhige Erwartungen. index.html-Gold kann als Nova-Ästhetik (kommerzieller Arm) weiterverwendet werden.
**Consequences:** Brand-Identity-Dokument geschrieben. Logo, Stempel, Email-Adressen müssen noch umgesetzt werden. Nova kann eine eigene separate Brand-Richtung haben.
**Reversibility:** moderat (alle Artefakte müssten angepasst werden)
**DSGVO impact:** none

### 2026-05-07 — Video-Strategie: Alle Plattformen gleichzeitig via Repurposing
**Context:** MAJER braucht Reichweite bevor die Website live geht — Ideen müssen validiert werden. Frage: Eine Plattform tief oder mehrere parallel.
**Options considered:**
1. TikTok first — höchste Reichweite, aber Plattform-Risiko
2. YouTube first — langsamer, aber evergreen
3. **Alle gleichzeitig via Repurposing** — gewählt
**Decision:** Ein Longform-Video → Opus Clip → TikTok + YouTube Shorts + Instagram Reels gleichzeitig. LinkedIn separat mit Textpost.
**Rationale:** Repurposing-Tools (Opus Clip, Buffer) existieren und kosten ~40€/Monat. Kein Extra-Aufwand pro Plattform. Kein Plattform-Lock-in.
**Consequences:** ~40€/Monat Tool-Budget für Video-Produktion. Creator-Workflow-System muss noch konkretisiert werden.
**Reversibility:** trivial
**DSGVO impact:** none

### 2026-05-07 — 1000-Fragen-System: One source of truth
**Context:** Video-Content-Strategie brauchte inhaltliches Fundament — welche Fragen werden beantwortet?
**Options considered:**
1. Ad-hoc Themen je nach Trends
2. Feste Themen-Säulen (3–5 Kategorien)
3. **1000-Fragen-Bank als one source of truth** — gewählt
**Decision:** 1000 nummerierte Fragen, 3 Bereiche × ~333. Jede Frage speist Videos, Portal-Curriculum, Website-FAQ und kommerzielle Produkte gleichzeitig.
**Rationale:** Einmalige Investition in Struktur verhindert Content-Chaos. 1000 beantwortete Fragen = unmittelbares SEO-Fundament + einzigartiges Wissens-Archiv in DE.
**Consequences:** Pocketbase-Schema muss Kollektion `tausend_fragen` bekommen. 30 Seed-Fragen definiert — braucht ~3 Jahre bis 1000 vollständig.
**Reversibility:** moderat (Umstrukturierung möglich, aber Aufwand)
**DSGVO impact:** none (Fragen sind öffentlich, keine personenbezogenen Daten)

### 2026-05-07 — Domain-Strategie: nova-tive.com heute, digitale-bildung.de als Ziel
**Context:** Heinrich hat Cloudflare-Domain nova-tive.com. Ziel-Domain digitale-bildung.de ist noch nicht registriert. Heute-Deployment benötigt eine funktionierende Domain für SSL.
**Options considered:**
1. Nur lokal testen, kein DNS heute — DNS in späterer Session
2. **nova-tive.com verwenden heute; digitale-bildung.de separat kaufen** — gewählt
3. digitale-bildung.de sofort kaufen und in gleicher Session konfigurieren
**Decision:** nova-tive.com für initiales Deployment. digitale-bildung.de separater Kauf.
**Rationale:** nova-tive.com bereits bei Cloudflare registriert und DNS-konfigurierbar. Kein Warten auf neue Domain-Registrierung. Configs verwenden digitale-bildung.de als Platzhalter (einfache Ersetzung später).
**Consequences:** Traefik-Labels und erste SSL-Zertifikate laufen unter nova-tive.com. Bei Domain-Wechsel: DNS-Umschwenk + Traefik-Label-Update (trivial).
**Reversibility:** trivial
**DSGVO impact:** none

### 2026-05-07 — Port-Kanonik: Uptime Kuma → 3201
**Context:** SKILL.md-Drafts hatten Verein Next.js auf 3001. Uptime Kuma läuft auf VPS bereits auf 3001. Konflikt.
**Options considered:**
1. Uptime Kuma bleibt 3001, Verein Next.js auf 3010
2. **Verein Next.js 3001, Uptime Kuma auf 3201** — gewählt
3. Ports via Traefik irrelevant (nur intern)
**Decision:** Verein Next.js: 3001, Nova Next.js: 3002, Uptime Kuma: 3201.
**Rationale:** Apps bekommen die "sauberen" Ports. Uptime Kuma ist Monitoring-Tool (kein End-User-Traffic), Port-Migration ist trivial.
**Consequences:** Uptime Kuma muss auf VPS neu konfiguriert werden (Port-Mapping ändern).
**Reversibility:** trivial
**DSGVO impact:** none

### 2026-05-06 — Hosting: Hostinger VPS mit Docker
**Context:** Hosting-Provider muss vor jeder Infrastruktur-Entscheidung fixiert sein. Frühe Notizen referenzierten Hetzner; Heinrich hat auf Hostinger korrigiert.
**Options considered:**
1. Hetzner Cloud — etablierter DE-Provider, gute API
2. **Hostinger VPS mit Docker + Portainer** — gewählt
3. Eigener On-Premise-Server — out of scope für i.G.-Phase
**Decision:** Hostinger VPS mit Docker + Portainer.
**Rationale:** Heinrichs Bestandsentscheidung. Stack-Anforderungen (Docker, Traefik, Pocketbase, n8n) laufen problemlos. Region DE/EU für DSGVO.
**Consequences:** Alle Infra-Konfiguration (Traefik-Labels, Volumes, Networking) ist auf Hostinger-Topologie ausgelegt. Migration zu anderem VPS-Provider ist moderate Effort.
**Reversibility:** moderate (Docker-Compose ist portabel; DNS via Cloudflare ist provider-agnostisch)
**DSGVO impact:** **yes** — AVV mit Hostinger muss eingeholt und im Verarbeitungsverzeichnis referenziert werden, bevor produktiv personenbezogene Daten gespeichert werden. DE/EU-Region in Hostinger-Settings bestätigen.

### 2026-05-06 — Repo-Topologie: pnpm + turborepo Monorepo
**Context:** Vereinsplattform und Nova OS teilen sich Agenten-Logik (`packages/shared`) und Pocketbase-Schema (`packages/db`). Frage: getrennte Repos oder Monorepo.
**Options considered:**
1. Zwei getrennte Repos (`majer-vereinsplattform`, `majer-nova-os`) — saubere Trennung, aber doppelte Tooling-Konfiguration und schwierige Code-Wiederverwendung für Agenten
2. **Monorepo mit pnpm + turborepo** — gewählt: `apps/verein/`, `apps/nova/`, `packages/shared/`, `packages/db/`, `packages/ui/`, `packages/config/`
3. Monorepo mit Nova als git-submodule — Flexibilität für späteres Open-Sourcing von Nova, aber höhere operative Komplexität
**Decision:** Monorepo mit pnpm + turborepo.
**Rationale:** Geteilte Agenten-Logik und Pocketbase-Typen sind die operative Kernanforderung. Ein einziger Dependency-Graph, eine CI-Pipeline, content-addressable storage von pnpm minimiert Disk und Install-Zeit. turborepo gibt Cache-Vorteile bei Build/Lint/Test.
**Consequences:** Alle künftigen MAJER-Apps leben in diesem Repo, sofern nicht explizit ein Split begründet ist. Kreuz-App-Imports gehen ausschließlich über `packages/`.
**Reversibility:** moderate (Split via `git filter-repo` + Dependency-Rewrite ist machbar, aber nicht trivial)
**DSGVO impact:** none

### 2026-05-06 — Skill-Scope: Breit (alle MAJER-Tech-Aufgaben)
**Context:** Skill `majer-tech-architect` musste auf Trigger-Scope festgelegt werden.
**Options considered:**
1. Eng — nur Vereinsplattform/Nova-OS-Code
2. **Breit — alle MAJER-Tech-Aufgaben** (Code, n8n, Docker/Portainer, Cloudflare, Agenten-Integration)
3. Sehr breit — inkl. Content (Leitfäden), Stiftungsanträge, Outreach
**Decision:** Breit (Option 2).
**Rationale:** MAJER-Infra ist eng verzahnt. n8n-Workflows triggern Vereins-Logik, Cloudflare-Regeln betreffen beide Apps. Eine Skill-Aktivierung pro Tech-Domäne wäre redundant.
**Consequences:** Skill-Description ist bewusst pushy formuliert, um Untertriggering zu verhindern. Content-Arbeit (Leitfäden, Outreach) bleibt außerhalb dieses Skills — eigenständig zu halten.
**Reversibility:** trivial (Skill-Description anpassen)
**DSGVO impact:** none

### 2026-06-11 — Vault = Single Source of Truth
**Entscheidung:** Obsidian-Vault im Monorepo (`Verein Digitale Bildung und Medienkompetenzen/`) ersetzt docs/ vollständig (Migration, nicht Indexierung). Claude schlägt im Vault nach statt Kontext zu fluten (Regel in CLAUDE.md).
**Alternativen:** Indexieren (verworfen: Drift-Risiko), Hybrid (verworfen: zwei Wahrheiten).

### 2026-06-11 — DLP-Ingest = volle Analyse
**Entscheidung:** Jeder Insta/TikTok/YouTube-Link → Download + Transkript + Analyse-Note (Hook/Format/CTA/Mechanik) in 40-Vorbilder/. Skill media-ingest, Tool tools/media_ingest.py. Downloads nur private Analyse (Urheberrecht), keine Re-Posts.

### 2026-06-11 — Slideshows via Canva MCP, Wortlaut nur per replace_text
**Entscheidung:** Canva MCP ist Produktionsweg (Heinrichs Wahl). Verifizierter Befund: generate-design erfindet Text — exakter Wortlaut MUSS per Editing-Transaction (replace_text) gesetzt werden. Plan B dokumentiert: HTML+Playwright. Doku: 50-Technik/slideshow-video-pipeline.md.

### 2026-06-12 — Claude Code IST der Agent (kein zweiter Bot)
**Entscheidung:** jarvis-v1 stillgelegt + archiviert (LaunchAgent entfernt). Agent-OS = Claude Code als Gehirn, Vault als Gedächtnis, Skills als Fähigkeiten, Routinen für Proaktivität, VPS als 24/7-Muskel. Architektur: 50-Technik/agent-os-architektur.md. Heinrich = HITL-Kritiker.
**Außerdem:** json/-Template-Löschung war ungewollt → restauriert. Markov 2.0 als eigener Skill neben v1.
