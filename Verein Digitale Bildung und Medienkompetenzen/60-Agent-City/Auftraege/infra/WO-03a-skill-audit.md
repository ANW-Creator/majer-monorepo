---
wo_id: WO-03a
titel: Skill-Audit — welche der 11 Skills sind lokal bereits installiert
pillar: infra
model: haiku
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/03_agent-hacks-skills.md
---

# WO-03a: Skill-Audit — lokale Skill-Inventur

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/03_agent-hacks-skills.md` — Manifest mit den 11 Skills und ihrer Rolle

## Auftrag
Erstelle eine Inventur-Tabelle aller 11 Skills aus dem 03-Manifest und prüfe für jeden, ob er unter `~/.claude/skills/<name>/SKILL.md` bereits existiert. Gib den Status (vorhanden / fehlt) und den exakten Pfad aus. Diese Tabelle ist die Grundlage für WO-03b (Wrapping) und WO-03c (Installation fehlender Skills).

## Schritte
1. Liste `~/.claude/skills/` auf (einschließlich Sub-Ordner der Plugin-Namespaces).
2. Prüfe für jeden der folgenden 11 Skills ob ein SKILL.md vorhanden ist:
   - juicy-cookie, dictionary, hunger-games, soul-transplant, treasure-map, skillception, method-actor, agent-army, skeleton-key, caveman, sorting-hat
3. Schreibe das Ergebnis als Markdown-Tabelle nach `apps/nova/agents/city/_build/skill-inventory.md`:
   | Skill | Pfad | Status |
   (Status: "vorhanden" / "fehlt" / "plugin" falls als Plugin installiert)
4. Für Caveman: prüfe ob das Plugin via `claude plugin list` registriert ist — Status = "plugin" falls ja.

## Fertig wenn
- `apps/nova/agents/city/_build/skill-inventory.md` existiert mit allen 11 Zeilen und realen Status-Werten.

## Output
- `apps/nova/agents/city/_build/skill-inventory.md`

## Guardrails
- Nur lesen und Datei schreiben. Keine Skills installieren oder deinstallieren. Bei Unsicherheit: status=blockiert.
