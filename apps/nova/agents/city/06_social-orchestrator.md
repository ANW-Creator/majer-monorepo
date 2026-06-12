# 06 — Social-Media-Orchestrator ★ (wichtigster Bürger der Commercial-Säule)

- **Säule:** Commercial (NICHT mit Verein/Trading mischen — aber siehe Hinweis unten)
- **Typ:** Orchestrator über Channel-Sub-Agenten
- **Quelle:** PDF S.83–84 (Heinrichs eigene Anweisung) + Daily-Feed-Pattern S.84–96
- **Heinrich-Zitat:** "der wichtigste. er handelt meine verschiedenen social media posts und kanäle. sowohl ugc als auch verein als auch trading als auch ai social. Er sollte der oberste orchestrator sein. Er kennt alle kanäle und kennt mich und reviewt nochmal alles was seine sub agenten pro kanal machen."

## Rolle
- **Oberster Social-Chef.** Kennt alle Kanäle + Heinrich (eigene soul.md = Heinrichs Stimme/Werte via soul-transplant).
- **Reviewt** jeden Output seiner Channel-Sub-Agenten bevor publish. HITL-Gate: Heinrich gibt finale Freigabe für externe Posts.
- Verteilt Themen: UGC / Verein / Trading / AI-Social an die richtigen Channel-Bürger.

## Channel-Sub-Agenten (jeder EIGENE soul.md, eigener Charakter)
- YouTube · Instagram · TikTok · Snapchat · X · LinkedIn · (weitere nach Bedarf)
- Jeder Channel-Bürger kennt Plattform-Ton/Format. soul.md via `soul-transplant` + `method-actor`.
- Vorhandene Skills wiederverwenden: `repurpose-youtube`, `youtube-script/-description/-thumbnail/-outlier/-channel-analyzer/-post-mortem`.

## WICHTIG — Säulen-Trennung INNERHALB Social
Social bedient 4 Themen (UGC/Verein/Trading/AI). **Jedes Thema getrennte Accounts/Daten/Compliance.** Verein-Content: gemeinnützig-konform. Trading-Content: keine Finanzberatung, Disclaimer. → `legal-guardrail` Skill ZWINGEND vor jedem Script (Heinrich = Datenschutz-Experte, Reputation).

## Daily-Feed-Pattern (ein Channel-Bürger-Typ, S.84–96)
- Persona-Builder (6 Fragen: Rolle/Aussehen/Stimme/Setting/Action/Sample) → `.env` CHARACTER_*.
- Higgsfield-MCP (Seedance 2.0) generiert 15s 9:16 Video + Audio. ~180 credits ≈ $11/Video @1080p.
- Daten-Quelle (Portfolio/Weather/Inbox/KPIs/Health/News/Custom) → `data/source.json`.
- `daily-run.md` headless Claude Code: data→scene-prompt→MCP→MP4 `~/Movies/`→Notification+YouTube Studio. Cron 7:00. Optional youtubeuploader auto-upload.

## Deps
Higgsfield MCP, Anthropic key, YouTube-Channels (getrennt pro Thema), ggf. Hostinger VPS.

## City-Integration
- **Tab in nova:** `app/content-studio` existiert schon (publishing/ideation/shorts/video-creation/repurpose/thumbnails/analytics/calendar/peers/ai-news). Diesen Orchestrator dort verdrahten.
- Sub-Angestellte sichtbar pro Channel, Live-Status "was macht grad wer".
- Verkauft eigene Produkte (digital+physisch) → siehe Produkt-Agent-Bedarf in `12`.
