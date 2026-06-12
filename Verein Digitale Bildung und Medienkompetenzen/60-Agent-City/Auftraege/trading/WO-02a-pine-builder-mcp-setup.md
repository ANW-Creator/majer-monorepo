---
wo_id: WO-02a
titel: Free Plan Unlocked — TradingView-MCP Setup + Compile-Test
pillar: trading
model: sonnet
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/02_free-plan-unlocked.md
---

# WO-02a: TradingView-MCP Setup + Compile-Test

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/02_free-plan-unlocked.md` — Manifest (Step 0, Deps, MCP-Befehle)

## Auftrag
Installiere die TradingView-MCP-Erweiterung lokal und stelle sicher, dass Pine-Script v6 kompilierbar ist. Das ist das technische Fundament fuer System 02 (Pine-Builder-Agent). Kein Indikator-Code wird in diesem Schritt geschrieben — nur die MCP-Verbindung einrichten und mit einem minimalen Test-Compile bestaetigen.

## Schritte
1. `git clone https://github.com/LewisWJackson/tradingview-mcp-jackson` nach `~/.claude/mcp/tradingview-mcp-jackson`.
2. `npm install` im geklonten Verzeichnis ausfuehren.
3. Eintraege in `~/.claude/.mcp.json` mergen (tradingview-mcp Eintrag hinzufuegen, bestehende Eintraege nicht ueberschreiben).
4. Claude Code neustarten (oder MCP-Reload triggern).
5. Bestaetigung: `tv_health_check` aufrufen — erwartetes Ergebnis: `cdp_connected: true`.
6. Minimalen Test-Compile: `pine_new` → leerem Script → `pine_smart_compile` → `pine_get_errors` (Ergebnis: keine Errors).
7. Wenn `tv_health_check` fehlschlaegt oder TradingView-Desktop nicht vorhanden: Escape-Path dokumentieren (`skip setup` → Builder laeuft ohne Live-Compile, nur Code-Output).

## Fertig wenn
- `tv_health_check` liefert `cdp_connected: true`, oder
- Escape-Path ist dokumentiert und im naechsten WO (WO-02b) referenzierbar.
- Kein NPM-Error im Install-Log.

## Output
- `~/.claude/mcp/tradingview-mcp-jackson/` (geklontes Repo + node_modules)
- `~/.claude/.mcp.json` (erweitert um tradingview-mcp Eintrag)

## Guardrails
- Nie bestehende MCP-Eintraege ueberschreiben — nur mergen. Bei JSON-Konflikt: status=blockiert + eskalieren. Kein Geld-Flow in diesem Schritt.
