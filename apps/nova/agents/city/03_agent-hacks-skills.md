# 03 — Agent Hacks (11 Skills Installer)

- **Säule:** Infra/Meta (Fundament der ganzen Stadt)
- **Typ:** Skill-Installer
- **Quelle:** PDF S.47–53
- **Job:** Installiert agent-building Skills nach `~/.claude/skills/<name>/SKILL.md`. Multi-Select welche. "Install everything (all 11)" zuerst.

## 11 Skills (die meisten SIND schon lokal installiert — siehe Skill-Liste)
| Skill | macht | Stadt-Nutzen |
|---|---|---|
| **juicy-cookie** | Reward/Punishment-System, SUCCESS/FAILURE messbar in CLAUDE.md/SOUL.md | jeder Bürger bleibt on-goal |
| **dictionary** | speichert Heinrichs Definitionen vager Wörter | kein Raten |
| **hunger-games** | scored Build-Ideen, picked Gewinner | priorisieren |
| **soul-transplant** | Interview → SOUL.md | **JEDER Bürger braucht eine soul.md** ← Kern |
| **treasure-map** | Architektur-Sketch → ARCHITECTURE.md + Scaffold | bevor multi-file Agent |
| **skillception** | Interview → neuer installierbarer Skill | Stadt wächst selbst |
| **method-actor** | Persona (Backstory/Voice/Relationships) → personas/<name>.md | Charaktere konsistent |
| **agent-army** | Team-Agents parallel | Sub-Angestellte |
| **skeleton-key** | MCP/Playwright Bridge für API-lose Sites | Connectoren |
| **caveman** | Token-Shorthand (Julius Brussee Plugin, MIT) | aktiv |
| **sorting-hat** | Task → billigstes ausreichendes Modell | Kosten senken |

## Install-Logik
- `~/.claude/skills/` muss existieren. Pro Skill außer Caveman: Ordner + `SKILL.md` schreiben.
- Caveman: `claude plugin marketplace add JuliusBrussee/caveman && claude plugin install caveman@caveman`.
- Nur Gewähltes installieren.

## City-Integration
- **Das ist das Betriebssystem-Fundament.** soul-transplant + method-actor erzeugen die `soul.md` jedes Bürgers. agent-army = wie Bürger Sub-Angestellte spawnen. sorting-hat = Kosten-Layer für Master-Orchestrator. dictionary + juicy-cookie = pro-Bürger Tuning.
- Status: viele dieser Skills bereits in lokaler Skill-Liste vorhanden → nicht neu installieren, nur referenzieren/wrappen.
