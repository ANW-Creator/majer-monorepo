---
wo_id: WO-S1
titel: soul.md-Template für alle Bürger
pillar: infra
model: sonnet
hitl: notify
risk: none
status: fertig
quelle: city/_master/ARCHITECTURE.md §3 + city/03_agent-hacks-skills.md (soul-transplant, method-actor)
---

# WO-S1: soul.md-Template für alle Bürger

## Kontext (nur das lesen)
- apps/nova/agents/city/_master/ARCHITECTURE.md (§3 Bürger-Modell)
- ~/.claude/skills/soul-transplant/SKILL.md
- ~/.claude/skills/method-actor/SKILL.md

## Auftrag
Erstelle die Vorlage `apps/nova/agents/city/_templates/SOUL.template.md` aus der jeder Bürger seine `soul.md` ableitet. Muss die Felder aus ARCHITECTURE §3 abdecken und kompatibel sein mit soul-transplant (## Who I Am / How I Decide / What I Value / How I Communicate / Standing Context / What Good Looks Like) + method-actor (Name+Rolle, Backstory, Voice, Operating Principles, Relationships).

## Schritte
1. `_templates/` anlegen.
2. Template schreiben mit Frontmatter `{citizen_id, name, pillar, type, hitl_level, reports_to, sub_agents[]}` + den genannten Sektionen.
3. Eine Zeile Kommentar pro Sektion was reinkommt.

## Fertig wenn
- `_templates/SOUL.template.md` existiert, deckt alle §3-Felder + beide Skills ab.

## Output
- apps/nova/agents/city/_templates/SOUL.template.md

## Guardrails
- Nur Template, keine echten Bürger befüllen (das sind eigene WOs). Secrets nie ins Template.
