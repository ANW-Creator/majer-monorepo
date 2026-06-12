# 09 — TradingView MCP Exchange Bot

- **Säule:** Trading
- **Typ:** Trade-Bot mit Safety-Check
- **Quelle:** PDF S.135–147
- **Job:** Verbindet TradingView + Claude + Crypto-Exchange. Liest Chart, prüft Strategie-Conditions aus `rules.json`, führt Trades aus. Cron-basiert.

## Setup (Steps 0–8)
0 Yapper (mac) · 1 `git clone jackson-video-resources/claude-tradingview-mcp-trading` · 2 Exchange wählen (BitGet default, 10 Optionen; API-Key mobil, **Withdrawals OFF**, IP-whitelist) → `.env` · 2b Prefs (PORTFOLIO_VALUE_USD, MAX_TRADE_SIZE_USD, MAX_TRADES_PER_DAY = Guardrails) · 3 TradingView-MCP `tv_health_check` (cdp_connected:true) · 4 Strategie: demo | eigene | YouTube-scrape (Apify Transcript-Scraper → `prompts/01-extract-strategy.md` → `rules.json`) · 5 Hostinger VPS deploy (cron, **PAPER_TRADING=true** default) · 6 Tax `trades.csv` · 7 Safety-Check erklären (jede entry_rule plain-English) · 8 Watch-Run `node bot.js`.

## Pro Run
rules.json lesen → TV live price+indicators → MACD aus candles → bias bull/bear/neutral → trade-limits (daily cap, max size) → **safety-check (ALLE entry conditions müssen passen)** → BitGet execute → `trades.csv` (tax-ready) + `safety-check-log.json` audit. Fail → stop + nennt welche condition + Wert.

## Cron (cloud nutzt Binance free market API, kein TV-Desktop)
4H `0 */4 * * *` · 1D `0 9 * * *` · 1H `0 * * * *`.

## Deps
Exchange API (withdrawals off!), TV-MCP, Apify (optional scrape), Hostinger VPS. `.env`: BITGET_API_KEY/SECRET/PASSPHRASE, PORTFOLIO_VALUE_USD, MAX_TRADE_SIZE_USD, MAX_TRADES_PER_DAY, APIFY_API_KEY?.

## City-Integration
- Tab: Bot-Status + Safety-Check-Log + trades.csv. Verdrahtet mit `app/strategies`.
- Strategie-Scrape teilt Apify-Connector mit Social-Säule. HITL: paper→live nur via .env-Flip durch Heinrich. **Disclaimer: keine Finanzberatung.**
