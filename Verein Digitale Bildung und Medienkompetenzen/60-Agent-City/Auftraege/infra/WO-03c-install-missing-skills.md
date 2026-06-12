---
wo_id: WO-03c
titel: Fehlende Skills installieren (nur die, die wirklich fehlen)
pillar: infra
model: codex
hitl: approve
risk: none
status: offen
quelle: apps/nova/agents/city/03_agent-hacks-skills.md
---

# WO-03c: Fehlende Skills installieren

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/_build/skill-inventory.md` — Inventur aus WO-03a (Status "fehlt")
- `apps/nova/agents/city/03_agent-hacks-skills.md` — Manifest mit Install-Logik

## Auftrag
Installiere NUR die Skills die in der Inventur (WO-03a) als "fehlt" markiert sind. Skills mit Status "vorhanden" oder "plugin" NICHT anfassen. Für jeden fehlenden Skill: Ordner + SKILL.md unter `~/.claude/skills/<name>/` anlegen. Caveman ist Sonderfall (Plugin, nicht File).

## Schritte
1. Lies `apps/nova/agents/city/_build/skill-inventory.md`.
2. Filtere Zeilen mit Status "fehlt".
3. Für jeden fehlenden Skill (außer caveman):
   a. Erstelle `~/.claude/skills/<name>/` falls nicht vorhanden.
   b. Schreibe eine minimale SKILL.md mit: Name, Zweck (aus Manifest), Aufruf-Anleitung, Eingabe/Ausgabe.
   c. Inhalt orientiert sich an `03_agent-hacks-skills.md` Spalten "macht" und "Stadt-Nutzen".
4. Falls caveman fehlt: schreibe NUR eine Anleitung als Kommentar in `apps/nova/agents/city/_build/skill-inventory.md` — Caveman-Installation erfordert interaktives Terminal ("claude plugin marketplace add JuliusBrussee/caveman"), darf nicht headless laufen.
5. Re-prüfe nach Installation ob SKILL.md lesbar ist.

## Fertig wenn
- Alle "fehlt"-Skills haben eine SKILL.md unter `~/.claude/skills/<name>/`.
- Caveman-Hinweis in skill-inventory.md falls noch nicht als Plugin registriert.

## Output
- `~/.claude/skills/<name>/SKILL.md` (je fehlender Skill)

## Guardrails
- Bestehende SKILL.md-Files NICHT überschreiben (idempotent). Vor jedem Schreiben prüfen ob Datei existiert. Kein Netzwerk-Call außer bei caveman (Plugin-Install). Bei Fehler: status=blockiert.
