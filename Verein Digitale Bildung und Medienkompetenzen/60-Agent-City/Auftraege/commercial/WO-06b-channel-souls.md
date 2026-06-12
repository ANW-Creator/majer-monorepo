---
wo_id: WO-06b
titel: Channel-Sub-Agenten soul.md (YouTube, Instagram, TikTok, X, LinkedIn, Snapchat)
pillar: commercial
model: fable
hitl: approve
risk: none
status: offen
quelle: apps/nova/agents/city/06_social-orchestrator.md
---

# WO-06b: Channel-Sub-Agenten soul.md

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/06_social-orchestrator.md` — Manifest (Channel-Liste, Plattform-Ton, Skills)

## Auftrag
Erstelle für jeden der 6 Channel-Bürger eine `soul.md` via `soul-transplant` + `method-actor`. Jeder Channel-Bürger hat einen eigenen Charakter, kennt den Plattform-Ton/Format seiner Plattform, und ist dem Social-Orchestrator (WO-06a) unterstellt. Vorhandene Skills (`repurpose-youtube`, `youtube-script`, etc.) sollen referenziert werden, nicht neu gebaut werden.

## Schritte
1. Erstelle für jeden der folgenden 6 Kanäle einen Citizen-Ordner und eine soul.md:
   - `citizens/yt-agent/` — YouTube: Langform, educational/documentary Ton, nutzt `youtube-script`, `youtube-thumbnail`, `repurpose-youtube`
   - `citizens/insta-agent/` — Instagram: visuell, kurz, Reels + Karussell
   - `citizens/tiktok-agent/` — TikTok: hook-first, 15–60s, trend-aware
   - `citizens/snapchat-agent/` — Snapchat: flüchtig, persönlich, raw
   - `citizens/x-agent/` — X (Twitter): Text-first, meinungsstark, Threads
   - `citizens/linkedin-agent/` — LinkedIn: professionell, DE + EN, Vereins- und Trading-Themen getrennt
2. Pro soul.md: Persona (Name, Plattform, Ton), Mandat (was darf er posten), Einschränkungen (was nie), verwendete Skills, Vorgesetzter (Social-Orchestrator).
3. Basis-Pfad: `apps/nova/agents/city/citizens/<name>/soul.md`

## Fertig wenn
- 6 soul.md-Dateien existieren, je eine pro Channel-Bürger.
- Jede soul.md benennt den Social-Orchestrator als übergeordneten Bürger.

## Output
- `apps/nova/agents/city/citizens/yt-agent/soul.md`
- `apps/nova/agents/city/citizens/insta-agent/soul.md`
- `apps/nova/agents/city/citizens/tiktok-agent/soul.md`
- `apps/nova/agents/city/citizens/snapchat-agent/soul.md`
- `apps/nova/agents/city/citizens/x-agent/soul.md`
- `apps/nova/agents/city/citizens/linkedin-agent/soul.md`

## Guardrails
- Kein echtes Posting. Nur soul.md-Dateien schreiben. legal-guardrail-Hinweis in jede soul.md. Bei fehlendem soul-transplant: status=blockiert.
