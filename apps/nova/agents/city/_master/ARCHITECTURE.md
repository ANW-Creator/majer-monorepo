# Agent-City — Master-Architektur (v0.1 Design)

Status: ENTWURF (Fable). Heinrich-Freigabe ausstehend. Reversibel. Datum 2026-06-12.
Zweck: EIN Betriebssystem (`apps/nova`, :3002) das alle Agenten-Bürger beherbergt, getrennt nach Säulen, mit einem Master-Orchestrator obendrauf, Heinrich als HITL.

## 1. Leitprinzipien (aus `.claude/rules/`)
- **Fundament vor Geschwindigkeit.** Muss stabil laufen wenn Heinrich nur noch überwacht.
- **HITL hart.** Claude/Agent baut + schlägt vor, Heinrich genehmigt. Nie umgekehrt bei Geld/extern/irreversibel.
- **Skalierbar.** Jeder Bürger = Klasse, nicht Einzelfall. Auf anderen Verein/Firma duplizierbar.
- **Säulen-Trennung ist Gesetz.** Verein (gemeinnützig) ⟂ Commercial ⟂ Trading. Keine geteilten Daten/Accounts/Secrets/Wallets.
- **Keine Hardcodes, .env für Secrets, kein `any`/`@ts-ignore`** (CLAUDE.md).

## 2. Vier Schichten
```
┌─ MENSCH (Heinrich) ── HITL-Approval-Queue ─────────────────────┐
│                                                                │
│  ┌─ ORCHESTRIERUNG ───────────────────────────────────────┐   │
│  │  Master-Orchestrator (CEO aller Bürger)                │   │
│  │   ├─ Säulen-Chef Verein                                │   │
│  │   ├─ Säulen-Chef Commercial → Social-Orchestrator      │   │
│  │   ├─ Säulen-Chef Trading → Trading-CEO (Paperclip)     │   │
│  │   └─ Säulen-Chef Infra                                 │   │
│  └────────────────────────────────────────────────────────┘   │
│                                                                │
│  ┌─ BÜRGER (Agenten, je soul.md) ─────────────────────────┐   │
│  │  Scouts, Channel-Agents, Worker, Monitore, Sub-Angest. │   │
│  └────────────────────────────────────────────────────────┘   │
│                                                                │
│  ┌─ FUNDAMENT ────────────────────────────────────────────┐   │
│  │  Event-Bus · agentmemory(MCP) · Vault · Secrets-Vault  │   │
│  │  Pocketbase · n8n · Traefik · legal-guardrail · Tax    │   │
│  └────────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────────┘
```

## 3. Bürger-Modell (jeder Agent gleich aufgebaut)
Verzeichnis `apps/nova/agents/city/<pillar>/<citizen>/`:
- `soul.md` — Identität/Backstory/Voice/Werte/Prinzipien/Relationships/Säule/HITL-Level (via `soul-transplant` + `method-actor`, Template S1).
- `manifest.json` — `{id, name, pillar, type, status, schedule, deps[], apis[], hitl_level, sub_agents[], runs_on}`.
- `runbook.md` — was der Bürger tut, Schritt für Schritt (aus dem PDF-Spec je System).
- optional `sub/` — Unter-Angestellte (eigene soul.md), nur mit Heinrich-Erlaubnis spawnbar (`agent-army`).

`hitl_level ∈ {auto, notify, approve}`:
- `auto` — reine Lese/Analyse (Scouts, Monitore). Läuft ohne Freigabe.
- `notify` — handelt, meldet danach (paper-Trades, interne Files).
- `approve` — blockiert bis Heinrich-Ja (Publishing, echtes Geld, externe Verträge, Wallet-TX).

## 4. Säulen-Isolation (technisch, nicht nur Doku)
`_master/pillars.json` = Registry. Pro Säule getrennt:
| Säule | Daten | Secrets | Identität | Geld |
|---|---|---|---|---|
| verein | Pocketbase-Scope `verein` | `.env.verein` | Vereins-Accounts | Vereinskonto, gemeinnützig |
| commercial | Scope `commercial` | `.env.commercial` | Brand-Accounts | Gewerbe |
| trading | Scope `trading` | `.env.trading` | Exchange/Wallets | Trading-Kapital, paper-first |
| infra | Scope `infra` | `.env.infra` | — | — |
Regel: ein Bürger liest/schreibt NUR seinen Säulen-Scope. agentmemory + Vault-Notes tragen Pflicht-Feld `pillar`. Cross-Säulen-Zugriff = verboten, Master-Orchestrator erzwingt. Verein darf NIE kommerzielle/Trading-Daten sehen (Gemeinnützigkeit + Steuer).

## 5. Orchestrierung
- **Master-Orchestrator:** nimmt Heinrichs Auftrag, klassifiziert Säule+Typ, routet an Säulen-Chef, löst Konflikte, broadcastet Markt-Regime (Markov-Skill) nur an Trading. Macht selbst keine Facharbeit. Modell: Fable (Routing-Entscheidungen), delegiert Mechanik runter (sorting-hat).
- **Säulen-Chefs:** Social-Orchestrator (Commercial, reviewt Channel-Agents), Trading-CEO (Paperclip :3100), Verein-Lead (bestehender MAJER-Stack), Infra-Lead.
- **Kommunikation:** Event-Bus (s.6). Innerhalb Trading zusätzlich Paperclip-Issues/Comments. Kein direkter Bürger↔Bürger-Call über Säulengrenze.

## 6. Fundament-Dienste
- **Event-Bus (MVP):** Append-JSONL `agents/city/_knowledge/events.jsonl`, Schema `{ts, citizen, pillar, type, status, msg}`. Später Pocketbase-Collection `city_events` + SSE → Dashboard live. (Phase K4.)
- **agentmemory** (Apache-2.0, MCP, ADR-001): Laufzeit-Gedächtnis je Bürger, Scope=pillar. Auf VPS deploybar.
- **Vault** (`Verein.../60-Agent-City/`): menschlich lesbare SSoT.
- **Secrets-Vault:** `.env.<pillar>` getrennt; Option Infisical/SOPS auf VPS. NIE im Code.
- **legal-guardrail (Pflicht-Gate):** vor jedem `approve`-Schritt mit externem Output. PASS/WARN/BLOCK.
- **Tax-Ledger:** ein Infra-Bürger aggregiert alle Geld-Bürger (trade-accounting/crypto-tax-export Skills) → DE-Steuer.
- **Uptime Kuma :3201:** Health der Bürger.

## 7. Dashboard (apps/nova, :3002)
- Neue Route `app/city/` = Bürger-Grid, Spalten = 4 Säulen, Karte je Bürger (Status/letztes Event/hitl_level/sub-count). Live aus Event-Bus.
- `app/city/[citizen]/` = Detail (soul, runbook, manifest, Event-Verlauf, Sub-Angestellte).
- `app/city/approvals/` = HITL-Inbox: offene `approve`-Anfragen, Ja/Nein.
- Bestehende Routes bleiben Säulen-Tools: `content-studio`=Commercial-Werkbank, `strategies`=Trading, `ugc`=Commercial, `ops`=Infra. City-Tab ist die Meta-Sicht darüber.
- API: `app/api/city/{events,citizens,approvals}/route.ts`.

## 8. Build-Reihenfolge (an QUEUE gekoppelt)
K (Wissensschicht) ✓teilweise → V (Content-Videos) → R (Repos) → S (Social-Orchestrator-Infra: soul-Template, Channel-Registry, Orchestrator-Skelett, Master-Orchestrator + pillars.json) → dann Dashboard-Route + Event-Bus → DANN Heinrichs finale Frage (F1).

## 9. Risiken / offen (HITL)
- VPS-Deploy aller Always-On-Bürger (VPS vorhanden, SSH einsammeln).
- Getrennte Social-Accounts pro Säule müssen existieren bevor Channel-Agents publishen.
- Trading-Kapital-Rahmen je Bürger (paper bleibt default).
- agentmemory native pillar-Scoping prüfen, sonst 4 Instanzen.
- Pocketbase-Schema für `city_events`/`approvals`/`agent_memory` designen (majer-tech-architect).
