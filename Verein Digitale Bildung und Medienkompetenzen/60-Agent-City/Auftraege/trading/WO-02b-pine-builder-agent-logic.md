---
wo_id: WO-02b
titel: Free Plan Unlocked — Builder-Agent Konversationslogik + BASE/MAX-Script
pillar: trading
model: sonnet
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/02_free-plan-unlocked.md
---

# WO-02b: Builder-Agent Konversationslogik + BASE/MAX-Script

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/02_free-plan-unlocked.md` — Manifest (Flow Steps 1–5, 10 Module, MAX MODE, Deps)

## Auftrag
Schreibe den konversationellen Builder-Agenten als Claude-Code-Skill. Der Agent fuehrt Heinrich Schritt-fuer-Schritt durch Auswahl und Zusammenstellung eines Pine-Script-v6-Indikators mit bis zu 10 Modulen. TALK FIRST / ACT SECOND: Kein Code vor dem finalen Output. Das Ergebnis ist ein AGENTS.md/Skill-File das einen kalten Agenten vollstaendig brieft.

## Schritte
1. Erstelle `~/.claude/skills/pine-builder/SKILL.md` mit folgendem Ablauf:
   - **Step 0 (Setup-Check):** Pruefe ob TV-MCP verfuegbar (`tv_health_check`). Wenn nein: Escape-Path "skip setup" — Builder laeuft rein code-basiert.
   - **Step 1 (Feature-Wahl):** AskUserQuestion: Build-Mode = `Curated` oder `MAX`. Bei Curated: 3 MultiSelect-Fragen ueber 10 verfuegbare Module (MA Suite, VWAP+Anchored VWAP, Key Levels, HTF Levels, Volume Profile, Sessions/Kill Zones, Signal Markers, MTF Dashboard, Multi-Symbol Screener, Smart Alerts). Signpost "Step 1 of 4".
   - **Step 2 (Tailor):** Fuer jedes gewaehlte Modul: eine Frage zur Konfiguration. "defaults" als valide Antwort. Signpost "Step 2 of 4".
   - **Step 3 (Assemble):** Starte vom BASE SCRIPT (s.u.). Nur mechanische Edits: `enXxx`-Switches auf `true`/`false` setzen, Input-Defaults baken. Keine Logik umschreiben. Disabled Module bleiben im Code (rendern nichts).
   - **Step 4 (Verify/Self-Heal):** Wenn TV-MCP verfuegbar: kompilieren via `pine_smart_compile`, Errors lesen via `pine_get_errors`, max 5 Fix-Loops. Common v6-Fixes dokumentieren (s.u.).
   - **Step 5 (Output):** Kompletten Script im ```pinescript Block ausgeben + Install-Steps + Alert-Wiring.

2. Dokumentiere im SKILL.md den BASE SCRIPT Platzhalter-Kommentar:
   ```
   // BASE SCRIPT v1.0 — Pine Script v6
   // Module: MA Suite (enMA=false), VWAP (enVWAP=false), Key Levels (enKL=false),
   //         HTF Levels (enHTF=false), Volume Profile (enVP=false), Sessions (enSS=false),
   //         Signal Markers (enSM=false), MTF Dashboard (enMTF=false),
   //         Multi-Symbol Screener (enMSS=false), Smart Alerts (enSA=false)
   // Alle Module disabled by default. Builder aktiviert per Switch.
   ```

3. Dokumentiere MAX MODE: "MAX BASE SCRIPT" verbatim — 21-Indikator × 6-Timeframe Matrix, 126/127 security-tuple elements, 6/40 security calls, ~14/64 plots, 1/9 tables. Nur Tailoring erlaubt: 6 TFs + Anchor-Datum.

4. Common v6 Fixes im SKILL.md festhalten (fuer Self-Heal Step 4):
   - `plot()` mit `na` ohne Typ-Cast → `float(na)` verwenden
   - `security()` max 40 Calls auf Free Plan
   - `max_bars_back` bei dynamischen Lookbacks angeben

## Fertig wenn
- `~/.claude/skills/pine-builder/SKILL.md` existiert.
- Alle 5 Steps sind als ausfuehrbare Anweisungen formuliert (kalter Agent kann es ohne Kontext ausfuehren).
- MAX MODE und BASE SCRIPT Struktur sind beschrieben.

## Output
- `~/.claude/skills/pine-builder/SKILL.md`

## Guardrails
- NIE Raw-Code vor Step 5 ausgeben. Ein Slot = ein Indikator (Free-Plan-Constraint). Kein Geld-Flow. Bei TV-MCP-Fehler: Escape-Path nehmen, nicht blockieren.
