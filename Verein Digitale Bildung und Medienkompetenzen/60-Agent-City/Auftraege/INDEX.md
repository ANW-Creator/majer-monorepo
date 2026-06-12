# Auftrags-Index (Single Source)

Status: offen / in_arbeit / fertig / blockiert. Reihenfolge: Infra-Fundament → Säulen-Bürger. dual-use → _REVIEW, gesperrt bis Heinrich+Recht.

## Infra (Fundament zuerst)
| WO | Titel | Modell | HITL | Status |
|---|---|---|---|---|
| S1 | soul.md-Template | sonnet | notify | offen |
| S2 | Channel-Registry + Stubs | sonnet | notify | offen (atomize) |
| S3 | Social-Orchestrator-Skelett | fable | approve | offen (atomize) |
| S5 | Master-Orchestrator + pillars.json | fable | approve | offen (atomize) |
| D1 | nova Dashboard-Route app/city/ | sonnet | notify | offen (atomize) |
| D2 | Event-Bus (events.jsonl → Pocketbase) | sonnet | notify | offen (atomize) |
| D3 | HITL-Approval-Inbox app/city/approvals | fable | approve | offen (atomize) |

## Mass-Atomisierung (läuft als eigener Auftrag)
| WO | Titel | Modell | Status |
|---|---|---|---|
| ATOM | Alle 12 city/NN_*.md Manifeste in atomare WOs zerlegen (Template folgen) | codex/sonnet | offen — siehe `_build/ATOMIZE-BRIEF` |

## Pro-Bürger (entstehen durch ATOM, je Säule)
commercial: Social-Orchestrator, Daily-Feed-Video, Produkt-Agent · trading: Insider(7), Hermes, Markov, Paperclip-Firm(6), TV-Bot, TAO-Monitor · _REVIEW: Airdrop-Farm (dual-use, gesperrt).

## dual-use (_REVIEW — gesperrt)
| WO | Titel | Grund |
|---|---|---|
| RV1 | Airdrop-Farm (Sybil) | ToS/Recht/Steuer DE — nur nach Heinrich+Rechts-Check |

## Atomisierte Bürger-WOs (Stand 2026-06-12)
Batch 1 fertig + verifiziert (Systeme 01/03/06/07). Batch 2 (05/09/11/08/04/02/10) läuft.

### infra
| WO | Titel | Modell | HITL | Status |
|---|---|---|---|---|
| 03a | Skill-Audit/Inventur | sonnet | notify | offen |
| 03b | Skill-Reference-Wrappers | sonnet | notify | offen |
| 03c | Fehlende Skills installieren | codex | approve | offen |

### commercial
| WO | Titel | Modell | HITL | Status |
|---|---|---|---|---|
| 06a | Social-Orchestrator soul.md | fable | approve | offen |
| 06b | Channel-souls | sonnet | notify | offen |
| 06c | nova content-studio Wiring | sonnet | notify | offen |
| 07a | Daily-Feed .env Setup | sonnet | approve | offen |
| 07b | Daily-Feed Scripts | sonnet | notify | offen |
| 07c | Daily-Feed Cron/VPS | codex | approve | offen |

### trading
| WO | Titel | Modell | HITL | Status |
|---|---|---|---|---|
| 01a | Insider common.py | sonnet | notify | offen |
| 01b | 5 Scout-Agenten | sonnet | notify | offen |
| 01c | Consensus + Dispatcher | sonnet | notify | offen |
| 01d | Install-Scripts | codex | approve | offen |
| 05* | Markov-Regime | (Batch 2) | | läuft |
| 09* | TV-Bot | (Batch 2) | | läuft |
| 11* | TAO-Monitor | (Batch 2) | | läuft |
| 08* | Paperclip-Firm | (Batch 2) | | läuft |
| 04* | Hermes | (Batch 2) | | läuft |
| 02* | Pine-Builder | (Batch 2) | | läuft |

### _REVIEW (dual-use, gesperrt)
| WO | Titel | Status |
|---|---|---|
| 10* | Airdrop-Farm (Sybil) | Batch 2 → _REVIEW, gesperrt bis Heinrich+Recht |

## Batch 2 fertig (2026-06-12) — alle Systeme atomisiert
### trading (Forts.)
| WO | Titel | Modell | HITL |
|---|---|---|---|
| 02a | Pine-Builder MCP-Setup | sonnet | notify |
| 02b | Pine-Builder Agent-Logik | sonnet | notify |
| 04a | Hermes Scaffold | sonnet | notify |
| 04b | Hermes Loop-Core | sonnet | notify |
| 04c | Hermes Railway-Deploy | sonnet | approve |
| 04d | Hermes Install+Handoff | codex | approve |
| 05a | Markov Skill-Verify | haiku | notify |
| 05b | Markov PineScript | sonnet | notify |
| 05c | Markov City-Integration (regime broadcast) | sonnet | notify |
| 08a | Paperclip Install+Env | sonnet | notify |
| 08b | Paperclip Firm-Dir (risk-thresholds 444) | sonnet | approve |
| 08c | Paperclip 6 Agenten + Delegation | fable | approve |
| 08d | Paperclip Verify+Handoff | haiku | notify |
| 09a | TV-Bot Repo+Env (Withdrawals OFF) | sonnet | notify |
| 09b | TV-Bot Strategy/rules.json | sonnet | notify |
| 09c | TV-Bot VPS Paper-Deploy | sonnet | approve |
| 09d | TV-Bot Safety-Check-Review | fable | approve |
| 11a | TAO Wallet+Config | sonnet | approve |
| 11b | TAO Scripts (deploy/monitor/alerts) | sonnet | approve |
| 11c | TAO PM2/VPS | codex | approve |
| 11d | TAO City-Integration + Tax (§22 EStG) | fable | approve |

### _REVIEW (dual-use, GESPERRT bis Heinrich+Recht)
| WO | Titel |
|---|---|
| 10a | Airdrop Prereqs/Clone |
| 10b | Airdrop Wallet-Encryption (10 Wallets) |
| 10c | Airdrop Funding/Bridge |
| 10d | Airdrop Telegram/VPS/PM2 |

**Stand: alle 11 Systeme + Infra-Keystones atomisiert. ~42 WOs. Bau = WOs ausführen (sonnet/haiku/codex je model-Feld), Fable nur für fable-WOs + Review.**
