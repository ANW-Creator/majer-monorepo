# Agent City — Index

Source: `AlleAgenten+SocialMedia.pdf` (173 S.). Hier zerlegt in Batch-Files, ein Agent-System pro File. Diese Files sind **Manifeste** (Seele + Rolle + Deps + Säule + Quelle), keine Voll-Code-Dumps. Gebaut wird später, ein File nach dem anderen.

## Ziel (Heinrich)
Aus dem "Supermarkt" eine **Stadt**: jeder Agent = Bürger mit eigener `soul.md`, eigenem Tab im OS (localhost **3002** = `apps/nova`), interagiert mit anderen, "drivet" gemeinsam den Erfolg. Kein neues Monorepo — alles fügt sich in die `apps/nova`-Struktur ein.

## Zwei Orchestrierungs-Ebenen (NICHT verwechseln)
- **Master-Orchestrator** (CEO aller Agenten): handled ALLE Bürger, routet Tasks, löst Konflikte, hält die Säulen-Trennung durch. Das ist der oberste Layer den Heinrich will. → Layer-Design in `12_city-and-repos.md`.
- **Social-Media-Orchestrator** (`06`): Chef NUR der Social-Säule. Reviewt seine Channel-Sub-Agenten (YT/Insta/TikTok/Snap…), jeder Channel eigene `soul.md`.

## Säulen (BEWUSST GETRENNT — keine Vermischung)
| Säule | Inhalt | Agenten |
|---|---|---|
| **Verein** (MAJER e.V.) | gemeinnützig, Bildung/Medienkompetenz | nur Verein-Tab, eigene Daten |
| **Commercial** | UGC, Produkte (digital+physisch), Personal Brand | Social-Orchestrator, Daily-Feed, Produkt-Agent |
| **Trading** | algo/quant, NIE mit Verein/Commercial gemischt | Insider, Hermes, Markov, Trading-Firm, TV-Bot, Airdrop, TAO |
| **Infra/Meta** | Skills, Memory, Routing, Self-Healing | Hacks-Skills, Master-Orchestrator |

## Harte Regeln (gelten für JEDEN Bürger)
- **HITL bleibt Heinrich.** Agenten dürfen Nischen finden + testen (paper/sim), aber echtes Geld / Live-Aktion nur nach expliziter Freigabe.
- **DE-Recht**: DSGVO/Steuer/Vereinsrecht beachten. KEINE FEHLER bei rechtlichen Dingen. `legal-guardrail` Skill vor jedem externen Content.
- **Paper/Sim default** überall wo Geld fließt. Live = bewusster Switch.
- Self-Healing + Connectoren/APIs pro Agent dokumentiert.

## Batch-Files
| # | File | System | Säule | Typ |
|---|---|---|---|---|
| 01 | `01_insider-routines.md` | Insider Routines (7 Scouts+Sophie+Ross) | Trading | scouts+consensus+dispatch |
| 02 | `02_free-plan-unlocked.md` | Pine Script Builder | Trading | builder |
| 03 | `03_agent-hacks-skills.md` | 11 Skills Installer | Infra/Meta | installer |
| 04 | `04_hermes-self-improving.md` | Self-improving Trading (Railway+Hermes) | Trading | worker+brain |
| 05 | `05_markov-regime.md` | Markov Regime Method | Trading | skill |
| 06 | `06_social-orchestrator.md` | Social-Media-Orchestrator + Channels | Commercial | orchestrator |
| 07 | `07_daily-feed-video.md` | Daily Personal-Feed Video (Higgsfield→YT) | Commercial | worker |
| 08 | `08_trading-firm-paperclip.md` | Zero Human Trading Firm (6 Agenten) | Trading | firm |
| 09 | `09_tradingview-bot.md` | TradingView MCP Exchange Bot | Trading | bot |
| 10 | `10_airdrop-farm.md` | Jackson Airdrop Farm (10 Wallets) | Trading | farm |
| 11 | `11_bittensor-tao.md` | Bittensor TAO Investment | Trading | monitor |
| 12 | `12_city-and-repos.md` | Stadt-Assembly + 500-Agents + Extra-Repos | Infra/Meta | meta |

## Status
- [x] PDF gelesen, in Batches zerlegt
- [ ] Heinrich beantwortet offene Fragen (siehe `12` Bottom: 20 Fragen)
- [ ] Master-Orchestrator + Dashboard-Tab Design
- [ ] Bürger nacheinander bauen
