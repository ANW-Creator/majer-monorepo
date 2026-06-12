# Repo-Verdikte (Agent-City)

Erstellt: 2026-06-12 | Branch: feat/agent-city

| Repo | Sprache | Lizenz | Was es macht | Verdikt | Säule | Nächster Schritt |
|---|---|---|---|---|---|---|
| R1 MoneyPrinterTurbo | Python 3.11+ | MIT | Vollautomatische Kurzfilm-Pipeline: Topic → Script → Stock-Material → TTS → Subtitle → MP4, WebUI + API, batch-fähig | **Bürger** | commercial | Agent `video-factory` bauen der MPT als Subprocess steuert; Higgsfield für Premium-Shots, MPT für Volume-UGC |
| R2 500-AI-Agents-Projects | Python / Notebooks | MIT | Kuratierte Liste von 500+ AI-Agent-Projekten quer durch alle Frameworks (CrewAI, AutoGen, LangGraph, Agno) und Industrien — kein ausführbarer Code selbst | Tool | infra | Top 10 siehe Sektion unten; als Referenzkatalog beim Scouting neuer Bürger nutzen |
| R3 agentmemory (bekannt) | TypeScript / Node | Apache-2.0 | Persistentes Gedächtnis für Coding-Agenten via MCP, Markdown-Vault, Memory-Tree; lokal-first, cloud-optional | **Bürger** | infra | ADR-001 = GEEIGNET; als Laufzeit-Memory-Schicht für alle Stadt-Bürger integrieren |
| R4 codegraph | TypeScript / Node | MIT | Semantischer Code-Knowledge-Graph via MCP; 16% billiger, 58% weniger Tool-Calls, 100% lokal; Auto-Config für Claude Code, Cursor, Codex | **Tool** | infra | Als MCP-Server in Claude Code wired; taugt als Code-Wissensschicht ergänzend zu ADR-001, kein eigenständiger Bürger |
| R5 ViMax | Python 3.12 | MIT | Agentic End-to-End Video Generation: Idea → Script → Storyboard → Character-Konsistenz → Video; Director+Screenwriter+Producer in einem System | **Bürger** | commercial | Evaluiere ViMax vs. MPT: ViMax für narrative Langform-Videos, MPT für schnelle UGC-Shorts; beide parallel betreiben |
| R6 stop-slop | Markdown / SKILL | MIT | Claude-Code-Skill der AI-Schreibmuster erkennt und entfernt (Phrasen, Strukturen, Rhythmus-Checks); kein ausführbarer Code | Tool | — | Als Skill in Content-Studio-Agenten laden; bei allen Output-Agenten als Post-Processing-Step hinzufügen |
| R7 SkillSpector | Python 3.12+ | Apache-2.0 | Security-Scanner für AI-Agent-Skills: 64 Vulnerability-Pattern, statische Analyse + optionale LLM-Semantik, SARIF/JSON/Markdown-Reports | Tool | infra | Vor jedem neuen Skill-Import in CI/CD laufen lassen; kein Bürger, aber Pflicht-Gate |
| R8 pm-skills | Markdown / Skills | MIT | 68 PM-Skills + 42 Workflows in 9 Plugins für Claude Code/Cowork (Discovery, Strategy, PRD, Launch, Metrics); kein eigener Code | Skip | — | Zu spezialisiert auf klassische PM-Workflows; kein Mehrwert für Heinrichs Agentenstadt |
| R9 openhuman | TypeScript / Tauri (Rust) | GPL-3.0 | Desktop-AI-Harness mit lokalem Memory-Tree, Obsidian-Vault, Managed-Services via Composio; early beta, proprietärer Backend-Anteil | Skip | — | GPL-3.0 + closed managed backend macht Einbettung problematisch; Funktionalität wird durch agentmemory + headroom abgedeckt |
| R10 headroom | Python / TypeScript | Apache-2.0 | Kontext-Kompressionsschicht für AI-Agenten: 60-95% Token-Reduktion, Library + Proxy + MCP + Agent-Wrap, Cross-Agent-Memory, `headroom learn` schreibt Korrekturen in CLAUDE.md | **Bürger** | infra | Bürger `token-optimizer` der alle ausgehenden Prompts der Stadt komprimiert; MCP-Server-Modus für sofortigen Zero-Code-Einstieg |
| R11 oh-my-pi | TypeScript / Rust (Bun) | MIT | Coding-Agent-Fork mit IDE-Integration: 40+ Provider, 32 Tools, 13 LSP-Ops, 27 DAP-Ops, 27k Zeilen Rust-Core, vollständig lokal | Skip | — | Direkter Konkurrent zu Claude Code, kein Einbettungsnutzen; Rust-Core-Overhead zu hoch für Stadt-Integration |

---

## R2 — Top 10 aus 500-AI-Agents-Projects

Nach den 4 Kriterien (Geld, Content/UGC, Orchestrierung/Memory, leicht einbettbar) gefiltert:

1. **Citadel** (github.com/SethGammon/Citadel) — Orchestriert Claude-Code-Agent-Flotten mit Lifecycle-Hooks, Skills, Campaign-Management und Postmortem-Architektur; direkt anwendbar auf Heinrichs Agent-City-Infrastruktur.
2. **Stockagent / Automated Trading Bot** (github.com/MingyuJ666/Stockagent) — Vollautomatischer Börsenhandel mit Echtzeit-Marktanalyse; passt auf Nova-EA-Säule und trading-Pillar.
3. **Instagram Post Generator / CrewAI** (crewAIInc/crewAI-examples) — Generiert und scheduled Instagram-Posts automatisch; direkt nutzbar im Content-Studio-Bürger.
4. **Media Trend Analysis Agent / Agno** (agno-agi/agno cookbook) — Analysiert Trends und Influencer auf digitalen Plattformen; ergänzt Market-Analyst und Content-Studio.
5. **YouTube Agent / Agno** (agno-agi/agno cookbook) — Analysiert YouTube-Videos: Summaries, Timestamps, Themes; passt auf repurpose-youtube-Skill und UGC-Pipeline.
6. **Financial Reasoning Agent / Agno** (agno-agi/agno) — Claude 3.5 Sonnet-basierte Aktienanalyse mit Yahoo Finance; direkt einsetzbar als Nova-EA-Research-Bürger.
7. **Plan-and-Execute Agent / LangGraph** (langchain-ai/langgraph) — Agent erzeugt mehrstufigen Plan und führt ihn sequenziell aus; Blaupause für Heinrichs Orchestrierungs-Layer.
8. **Hierarchical Agent Teams / LangGraph** (langchain-ai/langgraph) — Top-Level-Supervisor delegiert an spezialisierte Sub-Agenten; direkt auf Agent-City-Architektur übertragbar.
9. **Lead Score Flow / CrewAI** (crewAIInc/crewAI-examples) — Bewertet und priorisiert Leads automatisch; einsetzbar wenn Verein/MAJER kommerzielle Outreach-Pipelines braucht.
10. **NirDiamant/GenAI_Agents — Customer Support LangGraph** — Vollständiges Graph-basiertes Customer-Service-System; als Grundlage für Verein-Mitglieder-Support-Bürger verwertbar.

---

_Letzte Aktualisierung: 2026-06-12. Nächste Evaluation nach Bürger-Integration von MPT (R1) und headroom (R10)._
