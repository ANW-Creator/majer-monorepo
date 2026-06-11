# Agent-OS — Ein Agent für alle Lebensbereiche (Architektur)

Stand 2026-06-12. Ziel laut Heinrich: EIN Agent der alles handelt (Verein, Trading-Backtesting,
UGC für Fremde, Personal Brand, Termine privat/geschäftlich/Verein), proaktiv updated, mit ihm
wirkt und an sich selbst arbeitet. Heinrich ist das Human-in-the-Loop-Puzzle, das nur noch mit
Kritik lenkt. Kein "get rich quick" — ein KI-gestütztes Betriebssystem.

## Kernentscheidung

**Claude Code IST der Agent.** Kein neuer Bot, keine 10 Bots. Alles andere sind Organe:

| Schicht | Was | Status |
|---|---|---|
| Gehirn | Claude Code Session (dieses Terminal/VSCode) | läuft |
| Gedächtnis | Vault (Single Source of Truth) + Claude-Memory + CLAUDE.md | läuft seit 2026-06-11 |
| Fähigkeiten | Skills: media-ingest, markov-2-hedge-fund-method, repurpose-youtube, legal-guardrail, youtube-*, trading-skills, … | läuft |
| Hände | Bash, Dateisystem, Playwright (Browser), Canva MCP, git | läuft |
| Augen (Schnellblick) | `dashboard/heinrich-os.html` (Krypto live, Prioritäten) + apps/verein `(dashboard)`-Cockpit (MAJER OS) | läuft |
| Routinen (Proaktivität) | schedule/cron: Morning Briefing 07:30, Kalender-Event-Scan, Wochen-Review | **nächster Schritt** |
| Kanäle | Gmail- + Google-Calendar-Connectoren (verfügbar, noch nicht authentifiziert), PushNotification | **nächster Schritt** |
| Muskeln (24/7) | VPS Hostinger: n8n, Pocketbase, Worker — läuft auch wenn Laptop zu ist | Phase 4 (eigene Session) |
| Video-Fabrik | apps/nova mit Remotion (programmatisches Video-Rendering) + Canva-Pipeline + ElevenLabs | Bausteine da, Verkabelung offen |

## Die 3 Stufen (Roadmap)

**Stufe 1 — Proaktiv werden (nächste Session, ~1 Abend):**
1. Google Calendar + Gmail Connector authentifizieren
2. Morning-Briefing-Routine (07:30): Kalender heute + Prioritäten aus Vault + Dashboard-Snapshot + 1 Empfehlung "welches Event/Termin wahrnehmen"
3. Abend-Routine: progress.md-Eintrag erzwingen, offene HITL-Entscheidungen sammeln
→ Damit ist "er sagt mir proaktiv welche Events ich wahrnehmen sollte" erfüllt.

**Stufe 2 — Betrieb verlagern (VPS, Phase 4):**
SSH-Inspektion → Docker/Traefik → Pocketbase → n8n → apps/verein live. Routinen die ohne
Laptop laufen müssen (Monitoring, Posting-Queue, Backtest-Jobs) wandern auf den VPS.

**Stufe 3 — Computer-Use (/computer):**
Steuerung beliebiger Apps per Bildschirm existiert (Claude Computer Use), ist aber langsamer
und fehleranfälliger als direkte Werkzeuge. Regel: erst wenn eine Aufgabe weder per CLI, API,
MCP noch Routine lösbar ist. Stufe 1–2 decken ~90 % ab. Nicht mit der teuersten Schicht anfangen.

## HITL-Gates (nicht verhandelbar, aus HARD_RULES)

Agent baut + schlägt vor, Heinrich genehmigt: alles Destruktive, alles Externe (Posts, E-Mails
an Dritte, Trades), alles mit Geld. Kritik von Heinrich → post-mortem → Regel-Update. So
arbeitet das System "an sich selbst".

## Was bewusst NICHT gebaut wird

- Kein zweiter Voice-Bot (jarvis-v1 archiviert unter `archives/jarvis-v1/` — SSE/TTS/Obsidian-Bausteine bei Bedarf wiederverwendbar)
- Keine 10 Spezial-Bots — Spezialisierung über Skills, nicht über Prozesse
- Kein Auto-Trading ohne explizite Freigabe je Trade (Risk-Gates zuerst, siehe HARD_RULES)

Verwandt: [[system_architecture]] · [[slideshow-video-pipeline]] · [[Home]]
