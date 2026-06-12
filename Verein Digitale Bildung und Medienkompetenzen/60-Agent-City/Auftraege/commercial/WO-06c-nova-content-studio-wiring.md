---
wo_id: WO-06c
titel: Social-Orchestrator in nova app/content-studio verdrahten (Routing + Status-View)
pillar: commercial
model: sonnet
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/06_social-orchestrator.md
---

# WO-06c: Nova Content-Studio Routing für Social-Orchestrator

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/06_social-orchestrator.md` — Manifest (City-Integration, Tab-Anforderungen)

## Auftrag
Verdrahte den Social-Orchestrator-Bürger mit dem bereits existierenden `app/content-studio`-Tab in `apps/nova`. Ziel: eine Live-Status-Ansicht die zeigt, welcher Channel-Bürger gerade aktiv ist, wer auf Review wartet (HITL-Queue), und welche Skills im Einsatz sind. Kein neuer Tab — Erweiterung des bestehenden.

## Schritte
1. Lies die Verzeichnisstruktur von `apps/nova/app/content-studio/` um zu verstehen was bereits existiert.
2. Erstelle (oder erweitere) `apps/nova/app/content-studio/agents/page.tsx`:
   - Komponente `AgentStatusGrid`: zeigt die 6 Channel-Bürger als Karten (Name, Plattform, Status: idle/running/review-pending).
   - Datenquelle: statisches JSON-Mock `agents/data/channel-agents.json` (echtes Event-Bus-Binding kommt via WO D2).
3. Erstelle `apps/nova/app/content-studio/agents/data/channel-agents.json` mit den 6 Channel-Bürger-Einträgen (name, platform, status: "idle", skills: [...]).
4. Verlinke die neue `/content-studio/agents`-Seite im bestehenden Content-Studio-Nav.

## Fertig wenn
- `/content-studio/agents` rendert ohne Fehler in `apps/nova` (TypeScript strict, keine `any`).
- Die 6 Channel-Bürger erscheinen als Karten mit Mock-Status.
- Nav-Link existiert.

## Output
- `apps/nova/app/content-studio/agents/page.tsx`
- `apps/nova/app/content-studio/agents/data/channel-agents.json`

## Guardrails
- TypeScript strict, kein `any`, kein localStorage für Auth. Nur Mock-Daten, kein echter API-Call. Bestehende Seiten nicht überschreiben.
