# ADR-001 — Wissensschicht der Agent-City

Status: ENTSCHIEDEN (K1). Datum: 2026-06-12. Entscheider: Claude (Vorschlag), Heinrich (Freigabe ausstehend, kein Blocker — reversibel).

## Kontext
Stadt aus Agenten-Bürgern braucht (a) menschlich lesbares Wissen das Heinrich pflegt/liest, (b) Laufzeit-Gedächtnis das Bürger zwischen Runs teilen/abrufen, (c) optional einen Code-Index damit Bürger den nova-Codebase verstehen ohne alles zu laden. Bestehend: Obsidian-Vault `Verein Digitale Bildung und Medienkompetenzen/` = Single Source of Truth (CLAUDE.md). Pocketbase als Backend-DB vorhanden.

## Entscheidung
Drei-Schicht-Modell, keine Konkurrenz zum Vault:

1. **Mensch-Schicht = bestehender Obsidian-Vault.** Neuer Bereich `60-Agent-City/` darin (Säulen-getrennt: Verein/Commercial/Trading/Infra). Heinrichs SSoT. Kein zweiter Vault.
2. **Laufzeit-Schicht = agentmemory** (rohitg00, Eval in K3). Bürger schreiben/lesen Erinnerungen, Outcomes, gelernte Heuristiken programmatisch. Andockung an nova/Pocketbase zu prüfen. Fallback wenn ungeeignet: simple Pocketbase-Collection `agent_memory` (key/scope/value/ts) + JSONL-Cache.
3. **Code-Schicht = CodeGraph optional** (colbymchenry, Eval in R4). Pre-indexed Graph des nova-Codebase, damit Bürger gezielt navigieren. Nur wenn Verdikt positiv + Wartungsaufwand vertretbar. Sonst: bestehende Skill-/Datei-Suche reicht.

## Trennung pro Säule (hart)
Jede Memory-/Vault-Notiz trägt Pflicht-Feld `pillar ∈ {verein, commercial, trading, infra}`. Verein-Memory ist von Commercial/Trading lese-isoliert (gemeinnützig ≠ kommerziell ≠ Trading). Query-Layer erzwingt Scope.

## Konsequenzen
- + Kein Wissens-Duplikat, Heinrich behält einen Ort.
- + Bürger teilen Gedächtnis ohne Kontext-Overload (CLAUDE.md-Regel "nicht massenhaft laden").
- − agentmemory + ggf. CodeGraph = zwei neue Deps; in K3/R4 auf Embed-Tauglichkeit prüfen, sonst Pocketbase-Minimal.

## agentmemory-Verdikt (K3, 2026-06-12)
- **GEEIGNET als Laufzeit-Schicht.** Apache-2.0, npm `@agentmemory/agentmemory` + `@agentmemory/mcp`, gebaut auf iii-engine.
- Andockung trivial: MCP-Server → Claude Code direkt (53 MCP-Tools, 12 Auto-Hooks, 15 native Skills via `npx skills add rohitg00/agentmemory`). Jeder Bürger = MCP-Client.
- 0 externe DBs (self-contained), Hybrid-Search + Knowledge-Graph + Confidence-Scoring + Lifecycle — deckt genau "Bürger-Gedächtnis" ab. Benchmarks: 95.2% R@5, ~92%

## CodeGraph-Verdikt (wird in R4 ergänzt)
TBD.

## agentmemory-Verdikt (K3, 2026-06-12)
GEEIGNET als Laufzeit-Schicht. Apache-2.0. npm `@agentmemory/agentmemory` + `@agentmemory/mcp` (53 MCP-Tools, 12 Auto-Hooks), läuft direkt mit Claude Code als MCP-Client — genau unser Setup. 0 externe DBs (self-contained), Confidence-Scoring + Lifecycle + Knowledge-Graph + Hybrid-Search (Karpathy-LLM-Wiki-Pattern erweitert). Deploy-Optionen vorhanden (docker-compose/railway/fly) → passt auf Hostinger-VPS. Benchmarks: 95.2% R@5, ~92% Token-Ersparnis (Herstellerangabe, selbst validieren). Andocken: als MCP in Claude-Code-Config; Säulen-Trennung via Namespace/Scope pro pillar erzwingen (prüfen ob nativ unterstützt, sonst 4 getrennte Instanzen). Install: `npm i -g @agentmemory/agentmemory` + `npx skills add rohitg00/agentmemory`. Entscheidung ADR bestätigt: Vault (Mensch) + agentmemory (Laufzeit).
