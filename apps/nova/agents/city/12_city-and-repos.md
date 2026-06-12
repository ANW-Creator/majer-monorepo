# 12 — Stadt-Assembly + 500-Agents + Extra-Repos

- **Säule:** Infra/Meta
- **Quelle:** PDF S.174 (Heinrichs Schluss-Vision)
- **Heinrich-Zitat:** "aus diesem Supermarkt eine gesamte Stadt machen. alle Agenten wie 'Bürger' mit eigener soul.md, interagieren miteinander, driven zusammen meinen Erfolg."

## Master-Orchestrator (oberster Bürger, CEO aller Agenten)
- Kennt ALLE Bürger + Heinrich (soul-transplant). Routet Tasks, löst Konflikte, broadcastet Markt-Regime (`05`), erzwingt Säulen-Trennung Verein|Commercial|Trading.
- Pro Säule ein Säulen-Chef: Social-Orchestrator (`06`), Trading-CEO (`08`), Verein-Lead (aus bestehendem MAJER-Stack).
- HITL: alles Irreversible/Geld/extern → Heinrich-Freigabe. Agenten finden Nischen, testen paper/sim, zeigen Resultat → dann echtes Geld.
- Sub-Angestellte: jeder Bürger darf (mit Erlaubnis) eigene spawnen (agent-army).

## Repos die Heinrich integriert sehen will (Bürger-Kandidaten)
| Repo | Zweck | Stadt-Rolle |
|---|---|---|
| `ashishpatel26/500-AI-Agents-Projects` | 500 Agent-Projekte | **TODO: 10 beste rausziehen** → eigene Bürger; evtl. jeder eine Chance |
| `colbymchenry/codegraph` | pre-indexed knowledge graph | **Entscheidung: Obsidian vs CodeGraph** für Stadt-Wissen |
| `NVIDIA/SkillSpector` | Skill-Inspektion | Skill-Audit-Layer |
| `phuryn/pm-skills` | PM-Skills | Orchestrator-Mgmt |
| `chopratejas/headroom` | ? | evaluieren |
| `tinyhumansai/openhuman` | hilft Vorhaben besser machen | Persona/Human-Layer |
| `harry0703/MoneyPrinterTurbo` | **Short-Video-Gen** | **GARANTIERT** — Geld-verdienender UGC-Agent (Alt. zu Higgsfield, `07`) |
| `HKUDS/ViMax` | Video | Video-Pipeline |
| `hardikpandya/stop-slop` | Anti-Slop | Qualitäts-Gate Content |
| `rohitg00/agentmemory` | Agent-Memory | Stadt-Gedächtnis (vs/ergänzt codegraph) |
| `can1357/oh-my-pi` | ? | evaluieren |

## Offene Entscheidungen (an Heinrich)
1. **Wissensschicht:** Obsidian-Vault ODER CodeGraph (pre-indexed graph) ODER agentmemory? → meine Empfehlung: agentmemory für Laufzeit + Obsidian für menschlich-lesbar.
2. **500-Agents:** erst Top-10 rausziehen, dann evtl. mehr. Kriterien?
3. **Produkt-Agent:** Heinrich will einen der Geld verdient + Produkte (digital+physisch) verkauft. Eigener Bürger unter Commercial.

## Dashboard-Anforderung (nova :3002)
- Jeder Bürger = Tab/Karte. Visuell: was macht wer JETZT. Sub-Angestellte sichtbar.
- Säulen-Spalten (Verein|Commercial|Trading|Infra) — sichtbare Trennung.
- Heinrich meldete: localhost **3001** zeigt nichts/keine Live-Daten → separat prüfen (welcher Dienst sollte auf 3001?).

## Nächste Schritte (nach diesem Split)
1. Heinrichs Fragen beantworten (Wissensschicht, 500-Agents-Kriterien, Produkt-Agent).
2. Master-Orchestrator + Säulen-Chef-Design (treasure-map).
3. nova-Dashboard-Tab "City" bauen (Bürger-Grid + Live-Status).
4. Bürger einzeln bauen, je mit soul.md (soul-transplant/method-actor), beginnend mit Social-Orchestrator (`06`).
