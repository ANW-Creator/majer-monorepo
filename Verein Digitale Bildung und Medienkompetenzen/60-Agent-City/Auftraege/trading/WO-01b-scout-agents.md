---
wo_id: WO-01b
titel: Insider Routines — 5 Scout-Agenten (eddie, maggie, frank, maya, janet)
pillar: trading
model: sonnet
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/01_insider-routines.md
---

# WO-01b: Die 5 Scout-Agenten

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/01_insider-routines.md` — Manifest (Scouts-Tabelle, Architektur, Models)

## Auftrag
Schreibe die 5 Scout-Python-Scripts. Jeder Scout liest eine Daten-Quelle, ruft Claude via `common.run_scout()` auf, und schreibt ein Signal in die SQLite-DB via `common.record_signal()`. NIE Trades ausführen — nur informieren.

## Schritte
Schreibe je eine Datei `~/insider-routines/agents/<name>.py` für:

1. **eddie.py** — SEC Form 4:
   - Fetch `https://efts.sec.gov/LATEST/search-index?q=%22Form+4%22&dateRange=custom&startdt={yesterday}` (oder EDGAR full-text API).
   - Filter: Transaktionscode "P" (Purchase), C-Suite, Betrag ≥ $100.000.
   - Scout-Prompt: "SEC Form 4 insider buys. Ticker, buyer, amount, date. JSON-Array."
   - Direction: BULLISH. Schedule-Hinweis im Kommentar: täglich 06:00.

2. **maggie.py** — 13F Institutional:
   - Fetch EDGAR 13F-HR für Berkshire/Bridgewater/Renaissance/Citadel/Two Sigma.
   - Scout-Prompt: "13F changes. Net bullish/bearish per ticker. JSON."
   - Direction: BULLISH oder BEARISH. Schedule: So 19:00.

3. **frank.py** — Fed/FOMC:
   - Fetch `https://www.federalreserve.gov/feeds/speeches.xml` (RSS).
   - Scout-Prompt: "Classify dovish(bullish) oder hawkish(bearish). Kurzbegründung. JSON."
   - Direction: dovish→BULLISH. Schedule: Mo 08:00.

4. **maya.py** — On-chain Whale:
   - API: Etherscan / Whale Alert (ENV: `ETHERSCAN_API_KEY` optional, `WHALE_ALERT_API_KEY` optional).
   - Filter: WBTC/WETH/USDC/USDT, Betrag ≥ $5M.
   - Model: `common.get_claude(FAST_MODEL)` (Haiku) — günstig, oft.
   - Direction: accumulation→BULLISH. Schedule: alle 6h.

5. **janet.py** — Portfolio-Drift:
   - Lies `config/portfolio_target.json` + `config/portfolio_current.json`.
   - Berechne Drift je Asset (|current - target| in pp).
   - Wenn Drift > 5pp: record_signal mit direction BEARISH (overweight) oder BULLISH (underweight).
   - Kein Claude-Call nötig (reine Logik). Schedule: täglich 17:00.

Jedes Script: `if __name__ == "__main__": main()` Einstiegspunkt. Imports aus common. Logging via `common.log()`.

## Fertig wenn
- 5 `.py`-Dateien existieren, je kompilierbar (`python -m py_compile`).
- janet.py läuft ohne API-Key (nur JSON lesen).

## Output
- `~/insider-routines/agents/eddie.py`
- `~/insider-routines/agents/maggie.py`
- `~/insider-routines/agents/frank.py`
- `~/insider-routines/agents/maya.py`
- `~/insider-routines/agents/janet.py`

## Guardrails
- NIE Trades. Nur lesen + DB schreiben. Alle API-Keys aus ENV (nie hardcoden). Bei API-Fehler: log + graceful skip (kein crash).
