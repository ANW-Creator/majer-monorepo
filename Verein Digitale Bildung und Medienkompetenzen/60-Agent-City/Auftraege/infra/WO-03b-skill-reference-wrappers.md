---
wo_id: WO-03b
titel: Skill-Referenz-Wrappers — bereits installierte Skills in City-Kontext verankern
pillar: infra
model: sonnet
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/03_agent-hacks-skills.md
---

# WO-03b: Skill-Referenz-Wrappers für bereits vorhandene Skills

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/03_agent-hacks-skills.md` — Manifest (Rollen, City-Integration)
- `apps/nova/agents/city/_build/skill-inventory.md` — Inventur aus WO-03a (welche Skills schon da sind)

## Auftrag
Erstelle für jeden bereits vorhandenen Skill (Status "vorhanden" oder "plugin" in der Inventur) eine kompakte Referenz-Datei unter `apps/nova/agents/city/skills/`. Diese Referenz-Datei beschreibt, wie der Skill im City-Kontext zu rufen ist, welche anderen Bürger ihn nutzen, und welche Eingaben er erwartet. Sie ersetzt eine Neuinstallation — der Skill bleibt wo er ist, wird nur verdrahtet.

## Schritte
1. Lies `apps/nova/agents/city/_build/skill-inventory.md` (Ergebnis WO-03a).
2. Erstelle `apps/nova/agents/city/skills/` falls nicht vorhanden.
3. Für jeden Skill mit Status "vorhanden"/"plugin": schreibe `apps/nova/agents/city/skills/<name>-ref.md`:
   ```
   # <Name> — City-Referenz
   skill_path: ~/.claude/skills/<name>/SKILL.md  # oder "plugin"
   city_nutzer: [Liste der Bürger-Systeme die ihn brauchen]
   aufruf: <NL-Beispiel oder CLI-Snippet>
   input: <was der Skill als Kontext braucht>
   output: <was er zurückgibt>
   ```
4. Nutze das Manifest (03_agent-hacks-skills.md Spalte "Stadt-Nutzen") für city_nutzer und aufruf.

## Fertig wenn
- Für jeden vorhandenen Skill existiert eine `*-ref.md` unter `apps/nova/agents/city/skills/`.
- Keine SKILL.md-Datei wurde verschoben oder verändert.

## Output
- `apps/nova/agents/city/skills/<name>-ref.md` (je vorhandener Skill)

## Guardrails
- Nur schreiben, nichts an bestehenden Skill-Files ändern. Wenn Inventur (WO-03a) fehlt: status=blockiert.
