# Dashboard-Spec — `app/city/` (WO-D1/D2/D3)

Status: ENTWURF (Fable). Deckt Heinrichs Kern-Wunsch: "ich möchte alle sehen und visuell sehen was sie gerade machen, jeder ein Reiter." Liegt in nova (:3002). Modell für Bau: sonnet (Code), Logik-Entscheidungen fable.

## Routen
- `app/city/page.tsx` — **Bürger-Grid.** 4 Spalten = Säulen (Verein|Commercial|Trading|Infra), Farbe je Säule. Karte je Bürger: Name, Typ, Status-Punkt (auto/notify/approve), letztes Event (1 Zeile), Sub-Angestellten-Zähler, "läuft gerade"-Puls wenn aktiv. Verein-Spalte visuell abgesetzt (Trennungs-Hinweis).
- `app/city/[citizen]/page.tsx` — **Detail/Reiter.** soul (lesbar), runbook, manifest, Event-Verlauf (Timeline), Sub-Angestellte, HITL-Level, Quelle. Buttons: Pause/Resume (notify→Master), "Auftrag geben".
- `app/city/approvals/page.tsx` — **HITL-Inbox.** Offene `approve`-Anfragen (publish/Geld/Wallet/Vertrag): was, welcher Bürger, Diff/Vorschau, legal-guardrail-Ergebnis. Buttons Ja/Nein/Ändern. Das ist Heinrichs zentraler Freigabe-Ort.

## Daten (D2 — Event-Bus)
- MVP: `agents/city/_knowledge/events.jsonl`, Schema `{ts, citizen, pillar, type, status, msg, ref}`. API liest + tailt.
- Prod: Pocketbase-Collection `city_events` (+ SSE/Realtime → Live-Grid ohne Reload). Collections `approvals`, `agent_memory` (majer-tech-architect designt Schema).
- API-Routen: `app/api/city/events/route.ts` (GET list + POST append), `app/api/city/citizens/route.ts` (liest manifests), `app/api/city/approvals/route.ts` (GET offen, POST decide).

## Live-Status "was macht wer jetzt"
Jeder Bürger schreibt bei Start/Fortschritt/Ende ein Event (citizen, status=running|done|blocked|waiting_approval). Grid pollt /api/city/events (MVP) bzw. SSE (prod) → Karte zeigt aktuellen Zustand + Puls.

## Säulen-Trennung im UI
- Spalten getrennt, keine Cross-Säulen-Aktion im UI möglich.
- Verein-Karten zeigen Badge "gemeinnützig — getrennt".
- dual-use-Bürger (Airdrop) erscheinen NICHT im normalen Grid → eigener Reiter `app/city/review/` mit Warn-Badge, gesperrt bis Heinrich+Recht.

## Stack-Fit
Next.js 15 App Router + TS strict (CLAUDE.md). Keine localStorage-Auth. Pocketbase nie öffentlich. Tailwind (frontend-design Skill). Säulen-Farben analog Persona-Akzente.

## Reihenfolge
D2 Event-Bus MVP (events.jsonl + API) → D1 Grid (liest API) → D3 Approval-Inbox. Erst nach S1/S2/S5 (Bürger + Manifeste existieren).
