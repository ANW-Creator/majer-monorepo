# 02 — Free Plan Unlocked (Pine Script Builder)

- **Säule:** Trading
- **Typ:** konversationeller Builder-Agent
- **Quelle:** PDF S.28–47
- **Job:** EIN Pine-Script-v6-Indikator der die *analytischen* Features von TradingView-Paid-Plänen auf dem FREE-Plan nachbaut. Free gibt 2 Slots; ein Slot hält unbegrenzt Tools → alles in einen Slot packen.

## Onboarding-Stil
TALK FIRST/ACT SECOND. Eine Frage à la Zeit. Signpost ("Step 2 of 4"). Antworten zurückspiegeln. WHY in einer Zeile. NIE Raw-Code vor finalem Output.

## Flow (Steps 0–5)
- **0 Setup:** TradingView-MCP (`tv_health_check`, `tv_launch`, `pine_new`, `pine_set_source`, `pine_smart_compile`, `pine_get_errors`). MCP installieren (git clone `LewisWJackson/tradingview-mcp-jackson`, npm i, merge in `~/.claude/.mcp.json`), Claude Code restart, Test-Compile. Escape: "skip setup" → bauen ohne Live-Compile.
- **1 Features:** AskUserQuestion, Build-Mode = Curated | MAX. Curated = 3 multiSelect-Fragen über 10 Features.
- **2 Tailor:** nur gewählte Features tunen, ein Topic à la Zeit. "defaults" erlaubt.
- **3 Assemble:** vom BASE SCRIPT starten, NUR mechanische Edits (enXxx switches true/false, input-defaults baken). Keine Logik umschreiben. Disabled Module bleiben (rendern nichts).
- **4 Verify/Self-Heal:** auf echter TV kompilieren, Errors fixen (max 5 loops). Common v6 fixes dokumentiert.
- **5 Output:** kompletter Script im ```pinescript Block + Install-Steps + Alert-Wiring.

## 10 Module
1 MA Suite (4 MAs) · 2 VWAP+Anchored VWAP · 3 Key Levels PDH/PDL/PWH/PWL · 4 HTF Levels · 5 Volume Profile (approx) · 6 Sessions/Kill Zones · 7 Signal Markers · 8 MTF Dashboard · 9 Multi-Symbol Screener (alert-safe Flag) · 10 Smart Alerts (1 Slot, viele Conditions).

## MAX MODE
"MAX BASE SCRIPT" verbatim: 21-Indikator × 6-Timeframe Matrix = 126/127 security-tuple elements, 6/40 security calls, ~14/64 plots, 1/9 tables. Nur Tailoring: 6 TFs + Anchor-Datum.

## Deps
TradingView Desktop + TV-MCP. Free-Plan reicht (kompiliert Pine).

## City-Integration
- Tab: Indikator-Generator UI. Sub: könnte Strategien aus YT-Tradern scrapen (siehe 09).
- Reine Trading-Säule, kein Geld-Flow → niedriges HITL-Risiko.
