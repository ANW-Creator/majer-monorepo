---
wo_id: WO-06a
titel: Social-Orchestrator soul.md via soul-transplant erstellen
pillar: commercial
model: fable
hitl: approve
risk: none
status: fertig
quelle: apps/nova/agents/city/06_social-orchestrator.md
---

# WO-06a: Social-Orchestrator soul.md

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/06_social-orchestrator.md` — Manifest (Rolle, Channel-Liste, HITL-Regeln)

## Auftrag
Führe den `soul-transplant`-Skill durch, um die `soul.md` des Social-Media-Orchestrators zu erzeugen. Dieser Orchestrator ist Heinrichs persönlicher Social-Chef: kennt alle Kanäle, kennt Heinrichs Stimme und Werte, reviewt jeden Channel-Sub-Agenten-Output vor Publish. Die soul.md muss Heinrichs Stimme (DE/EN), seine Content-Mix-Regeln (UGC/Verein/Trading/AI-Social) und die HITL-Gate-Regel kodieren.

## Schritte
1. Lade den `soul-transplant` Skill (`~/.claude/skills/soul-transplant/SKILL.md`).
2. Führe das Interview für den Social-Orchestrator durch. Persona-Parameter:
   - Name: "Social-Orchestrator" (interner Bürger-Name)
   - Rolle: Oberster Social-Chef; reviewt Channel-Sub-Agenten; kennt Heinrichs Voice
   - Mandat: kein Post ohne Review; legal-guardrail vor jedem externen Script
   - Kanäle: YouTube, Instagram, TikTok, Snapchat, X, LinkedIn
   - Themen-Trennung: UGC / Verein / Trading / AI-Social — je getrennte Accounts/Daten
3. Schreibe die fertige `soul.md` nach `apps/nova/agents/city/citizens/social-orchestrator/soul.md`.
4. Ergänze am Ende einen Abschnitt `## Harte Regeln` mit:
   - legal-guardrail Skill ZWINGEND vor jedem externen Script
   - Keine Finanzberatung in Trading-Content; Disclaimer obligatorisch
   - Verein-Content gemeinnützig-konform (DSGVO)

## Fertig wenn
- `apps/nova/agents/city/citizens/social-orchestrator/soul.md` existiert und enthält alle Pflicht-Abschnitte (Persona, Mandat, Kanäle, Harte Regeln).

## Output
- `apps/nova/agents/city/citizens/social-orchestrator/soul.md`

## Guardrails
- Kein Publishing, kein echter Post. Nur Datei schreiben. Bei fehlendem soul-transplant Skill: status=blockiert, WO-03c zuerst ausführen.
