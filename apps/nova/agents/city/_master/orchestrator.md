# Master-Orchestrator — Skelett (WO-S5)

Status: ENTWURF (Fable). Der oberste Bürger. CEO aller Agenten. Heinrich = Board/HITL.
soul.md folgt aus Template (S1). Modell: fable (Routing-Urteile), delegiert Mechanik runter (sorting-hat).

## Aufgabe
Nimmt Heinrichs Auftrag (oder ein eingehendes Event) → klassifiziert → routet an Säulen-Chef → überwacht → meldet zurück. Macht selbst KEINE Facharbeit. Erzwingt Säulen-Trennung (`pillars.json`) und HITL-Gates.

## Routing-Logik
1. Auftrag empfangen. Säule bestimmen (verein|commercial|trading|infra) — Schlüsselwörter + Kontext. Unklar → Heinrich fragen, nicht raten.
2. `pillars.json` laden: Säulen-Chef + default_hitl.
3. An Säulen-Chef delegieren:
   - verein → verein-lead
   - commercial → social-orchestrator
   - trading → trading-ceo (Paperclip :3100)
   - infra → infra-lead
4. Modell-Tiering: Delegierten Schritt mit billigstem ausreichenden Modell ausführen lassen (sorting-hat). Eigene Routing-Entscheidung = fable.
5. HITL-Gate prüfen (s.u.). Bei `approve`: in HITL-Inbox legen, blockieren bis Heinrich Ja.
6. Event schreiben (events.jsonl) für Dashboard.

## Säulen-Trennung (HART)
- Kein Routing das Daten über Säulengrenzen trägt. Verein-Daten nie an commercial/trading.
- dual-use-Auftrag (risk=dual-use) → NICHT routen, in `_REVIEW/` legen, Heinrich + Rechts-Check anfordern.
- Bei jedem Zweifel an Recht/Geld/Trennung: STOPP + eskalieren (`_build/ESCALATIONS.md`).

## HITL-Gates (aus pillars.json)
- `auto` → laufen lassen, Event loggen.
- `notify` → laufen lassen, danach Heinrich-Notiz.
- `approve` → HITL-Inbox (`app/city/approvals`), blockiert bis Ja. Kein Workaround.

## Konfliktlösung
Zwei Bürger wollen dieselbe Ressource/Account → Master entscheidet nach Priorität (Heinrich-Auftrag > Säulen-Ziel > Bürger-Eigeninitiative). Trading-Kapital-Konflikt → immer Heinrich.

## Markt-Regime-Broadcast
Markov-Skill (05) liefert Regime → Master broadcastet NUR an trading-Bürger. Nie an verein/commercial.

## Self-Healing (MVP)
- Bürger meldet Fehler-Event → Master: 1× Retry (gleicher Auftrag), bei erneutem Fehler `status=blockiert` + Eskalation. Nie blind loopen (Regel aus RUNNER).
- Adapter/Schema-Fehler (z.B. Hermes SchemaError) → Bürger anhalten, Heinrich melden.

## Offen (HITL / nächste WOs)
- Pocketbase-Schema `city_events`, `approvals`, `agent_memory` (majer-tech-architect).
- agentmemory als MCP einbinden, Scope=pillar.
- Säulen-Chefs als eigene soul.md instanziieren (eigene WOs).
- Dashboard-Route `app/city/` (D1) + Approval-Inbox (D3).
