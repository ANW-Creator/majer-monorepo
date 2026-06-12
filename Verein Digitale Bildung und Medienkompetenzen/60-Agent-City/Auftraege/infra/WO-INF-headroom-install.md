---
wo_id: WO-INF-headroom
titel: headroom (token-optimizer) installieren + MCP wiren
pillar: infra
model: sonnet
hitl: notify
risk: none
status: offen
quelle: city/_knowledge/REPO-VERDICTS.md (R10 headroom, Apache-2.0)
---

# WO-INF-headroom: headroom token-optimizer installieren

## Kontext (nur das lesen)
- apps/nova/agents/city/_knowledge/REPO-VERDICTS.md (R10-Zeile)
- tools/_repo-eval/headroom/README.md (echte Install-Schritte)

## Wichtig
NICHT das bare npm-Paket `headroom` nehmen — das ist headroom.js (Scroll-Lib), FALSCH. Es geht um `chopratejas/headroom` (Kontext-Kompression, MCP-Server, 60-95% Token-Ersparnis, Apache-2.0, Python+TS).

## Auftrag
1. `git clone --depth 1 https://github.com/chopratejas/headroom tools/_repo-eval/headroom` (falls leer/fehlt).
2. README.md lesen → echte Install-Methode befolgen (npm/pip/build). KEIN sudo/global ohne Not — bevorzugt npx/lokal/venv.
3. MCP-Server-Modus in Projekt-`.mcp.json` einhängen (merge, nicht clobbern — wie agentmemory). Server-Name `headroom`.
4. `headroom learn`-Mechanik prüfen (schreibt Korrekturen in CLAUDE.md) — NUR aktivieren wenn es CLAUDE.md nicht ungefragt überschreibt (HITL).
5. Smoke-Test: MCP-Tool-Liste sichtbar nach Claude-Code-Neustart.

## Fertig wenn
- headroom-MCP in .mcp.json, Smoke-Test grün, kein Clobber von trigger/agentmemory.

## Output
- .mcp.json (ergänzt), tools/_repo-eval/headroom (gitignored)

## Guardrails
- Kein global-npm-sudo. CLAUDE.md nicht ungefragt überschreiben lassen. Secrets nie hardcoden.
