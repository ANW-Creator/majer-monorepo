# Social-Orchestrator — Skelett (WO-S3)

Status: ENTWURF (Fable). Säulen-Chef Commercial. Heinrichs wichtigster Bürger (PDF S.83). soul.md = Heinrichs Stimme (soul-transplant aus CLAUDE.local.md Brand Voice). Modell: fable (Review-Urteile), delegiert Produktion an Channel-Agents (sonnet/haiku).

## Rolle
Kennt alle Kanäle + Heinrich. Routet Themen (ugc/verein/trading/ai) an den richtigen Channel-Bürger, **reviewt jeden Output vor publish**, hält Themen-/Säulen-Trennung, gibt erst nach legal-guardrail + Heinrich-Approve frei.

## Flow
1. Idee/Auftrag rein (von Master oder Heinrich). Thema bestimmen.
2. `channels.json` laden: welche Channels bedienen das Thema, welcher Account-Ref.
3. **Verein-Check:** Thema=verein → NUR Vereins-Accounts, eigener Channel-Bürger, gemeinnützig-konform. Nie über Brand-Account.
4. Channel-Bürger (eigene soul.md) produziert Entwurf — nutzt bestehende Skills: repurpose-youtube, youtube-script/-description/-thumbnail/-outlier, Daily-Feed-Video (07).
5. **Review (Social-Orchestrator, fable):** Brand-Voice (CLAUDE.local.md: kein Lifestyle-Bullshit, "ich baue das gerade"), Format/Plattform, Faktencheck.
6. **legal-guardrail Pflicht-Gate:** PASS → weiter. WARN → fixen. BLOCK → zurück an Channel. (Heinrich = Datenschutz-Experte, Reputation.)
7. Thema=trading → Disclaimer "keine Anlageberatung" zwingend.
8. **HITL-approve:** Entwurf in `app/city/approvals`. Heinrich Ja → publish. Sonst blockiert.
9. Event loggen (events.jsonl). Nach publish: youtube-post-mortem nach 48h.

## Channel-Bürger (S2, je eigene soul.md)
youtube · instagram · tiktok · x · linkedin · snapchat (+ Vereins-Pendants für Thema=verein). Stubs aus SOUL.template.md (S1). Jeder kennt Plattform-Ton.

## Säulen-/Themen-Trennung (HART)
- verein-Content ≠ commercial-Account. Getrennte Identitäten (channels.json account_ref).
- Trading-Content bleibt Content (commercial), löst KEINE Trades aus — das ist Trading-Säule.
- Kein Bürger postet ohne Review + legal-guardrail + HITL.

## Sub-Angestellte (mit Heinrich-Erlaubnis)
Channel-Bürger darf eigene Sub-Agents spawnen (agent-army): z.B. Thumbnail-Spezialist, Schnitt, Community-Antworten. Eigene soul.md, hitl geerbt.

## Wiring zu nova (WO-S4, separat)
`app/content-studio/*` = Werkbank: publishing/ideation/shorts/video-creation/repurpose/thumbnails/analytics/calendar/peers/ai-news. Map welche Route welcher Bürger bedient — kein Code-Move.

## Offen (nächste WOs)
- S2 Channel-soul.md-Stubs erzeugen (nach S1-Template).
- S4 Wiring-Map.
- Produkt-Agent (digital+physisch verkaufen) als eigener commercial-Bürger — Heinrich-Wunsch.
- Higgsfield vs MoneyPrinterTurbo für Video-Gen (Repo-Verdikt R1 abwarten).
