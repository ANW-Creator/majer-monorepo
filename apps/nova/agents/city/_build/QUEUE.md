# Build Queue — Agent City

Reihenfolge (Heinrich): **Wissensschicht → alle Repos → Social-Orchestrator Infra-Fundament → DANN finale Frage.**
Self-Cron arbeitet GENAU EIN unchecked Item pro Firing, dann stop (Anti-Crash). Siehe `RUNNER.md`.

Status-Legende: `[ ]` offen · `[~]` in Arbeit · `[x]` fertig · `[!]` blockiert (Grund dahinter).

## Phase K — Wissensschicht
HINWEIS: Obsidian-Vault existiert bereits = `Verein Digitale Bildung und Medienkompetenzen/` (Single Source of Truth, Bereiche 00-Index/10-Verein/20-Curriculum/30-Content-Studio/40-Vorbilder/50-Technik/90-Inbox). NICHT doppeln.
- [x] K1 — ADR Wissensschicht entscheiden (`_knowledge/ADR-001-knowledge-layer.md`). Entscheidung: bestehender Obsidian-Vault (menschlich, SSoT) + agentmemory (Laufzeit-Gedächtnis der Bürger) + CodeGraph optional (Code-Index, nach R4-Verdikt). Trennung pro Säule.
- [x] K2 — Stadt-Bereich im BESTEHENDEN Vault anlegen: neuer Ordner `Verein Digitale Bildung und Medienkompetenzen/60-Agent-City/` mit `index.md` + Unterordnern `Verein/ Commercial/ Trading/ Infra/`. In `00-Index/Home.md` verlinken. KEIN neuer Vault.
- [x] K3 — agentmemory evaluieren: clone `rohitg00/agentmemory` nach `tools/_repo-eval/agentmemory` (--depth 1), README lesen, 5-Zeilen-Verdikt in `_knowledge/ADR-001` ergänzen (city-runtime-memory? deps? embed-fähig? wie an nova/Pocketbase andocken?).
- [ ] K4 — Event/Status-Bus Skizze: `_knowledge/city-eventbus.md` — wie Bürger Live-Status melden (Dashboard "was macht wer jetzt"). MVP: JSONL-Append `_knowledge/events.jsonl`; später Pocketbase-Collection. Säulen-Feld pflicht.

## Phase V — Content-Videos ingesten (Heinrich-Prio: "wichtiger und cooler für content")
Je 1 Video/Item via `media-ingest`-Skill (yt-dlp Download + Transkript + Analyse-Note in Vault `40-Vorbilder/`). Abläufe dokumentieren (was zeigt der YouTuber Schritt für Schritt). Bei yt-dlp-Fehler: `[!]` + Grund, weiter.
- [~] V1 (metadata+ANALYSE fertig; audio+TRANSCRIPT→codex) — https://youtu.be/eBXx4UbqQ-I
- [~] V2 (metadata+ANALYSE fertig; audio+TRANSCRIPT→codex) — https://youtu.be/WVT2FCjhDDY
- [~] V3 (metadata+ANALYSE fertig; audio+TRANSCRIPT→codex) — https://youtu.be/c8TE0T_LLt4
- [~] V4 (metadata+ANALYSE fertig; audio+TRANSCRIPT→codex) — https://youtu.be/4itY-VI7QSE
- [~] V5 (metadata+ANALYSE fertig; audio+TRANSCRIPT→codex) — https://youtu.be/p28qPYMOSzw
- [~] V6 (nach V1-5 transkripten) — Sammel-Note: gemeinsame Abläufe/Patterns der 5 Videos → `60-Agent-City/Commercial/youtube-ablaeufe.md`, Relevanz für Social-Orchestrator (06/07) notieren.

## Phase R — Repos evaluieren (je 1 Repo/Item, clone --depth 1 → `tools/_repo-eval/`, 5-Zeilen-Verdikt → `_knowledge/REPO-VERDICTS.md`)
Kriterien: (1) verdient Geld (2) Content/UGC (3) Orchestrierung/Memory-Infra (4) leicht einbettbar (Py/TS, offene Lizenz). Verdikt = Bürger? / Tool? / Skip + Säule.
- [ ] R1 — `harry0703/MoneyPrinterTurbo` (PRIO: Short-Video-Gen, Geld-UGC-Agent)
- [ ] R2 — `ashishpatel26/500-AI-Agents-Projects` (NICHT voll clonen; README/Liste holen → Top-10 nach Kriterien rausziehen → eigene Liste in REPO-VERDICTS)
- [ ] R3 — `rohitg00/agentmemory` (Verdikt aus K3 hierher kopieren)
- [ ] R4 — `colbymchenry/codegraph` (Code-Knowledge-Graph)
- [~] R5 (→codex, CODEX-BRIEF Aufgabe B) — `HKUDS/ViMax` (Video-Pipeline)
- [~] R6 (→codex, CODEX-BRIEF Aufgabe B) — `hardikpandya/stop-slop` (Content-Qualitäts-Gate)
- [~] R7 (→codex, CODEX-BRIEF Aufgabe B) — `NVIDIA/SkillSpector` (Skill-Audit)
- [~] R8 (→codex, CODEX-BRIEF Aufgabe B) — `phuryn/pm-skills` (PM/Orchestrierungs-Skills)
- [~] R9 (→codex, CODEX-BRIEF Aufgabe B) — `tinyhumansai/openhuman` (Human/Persona-Layer)
- [~] R10 (→codex, CODEX-BRIEF Aufgabe B) — `chopratejas/headroom` (evaluieren — Zweck unklar)
- [~] R11 (→codex, CODEX-BRIEF Aufgabe B) — `can1357/oh-my-pi` (evaluieren — Zweck unklar)
- [ ] R12 — REPO-VERDICTS finalisieren: Tabelle Repo→Verdikt→Säule→nächster Schritt. Commit.

## Phase S — Social-Orchestrator Infra-Fundament
- [ ] S1 — `soul.md`-Template + Generator-Doc: `agents/city/_templates/SOUL.template.md` (Name/Backstory/Voice/Werte/Prinzipien/Relationships/Säule/HITL). Nutzt soul-transplant + method-actor.
- [ ] S2 — Channel-Registry: `agents/city/social/channels.json` (youtube/instagram/tiktok/snapchat/x/linkedin → Status/Thema/account-ref) + je ein `social/<channel>/soul.md` Stub aus Template.
- [ ] S3 — Social-Orchestrator-Skelett: `agents/city/social/orchestrator.md` (Review-Flow, Theme-Routing UGC/Verein/Trading/AI, **legal-guardrail Pflicht-Gate**, HITL-Approval vor publish).
- [ ] S4 — Wiring-Plan zu `app/content-studio`: `agents/city/social/wiring.md` — welche bestehende nova-Route welcher Bürger bedient (publishing/ideation/shorts/video-creation/repurpose/thumbnails/analytics). Kein Code-Move, nur Map.
- [ ] S5 — Master-Orchestrator-Skelett + Säulen-Registry: `agents/city/_master/orchestrator.md` + `_master/pillars.json` (Verein|Commercial|Trading|Infra, je isolierte Secrets/Daten/Identität). Commit.

## Phase F — Final
- [ ] F1 — **STOP. Cron löschen. Heinrich die finale Frage stellen** (laut seiner Ansage erst jetzt). Zusammenfassung was gebaut wurde + offene HITL-Entscheidungen.
