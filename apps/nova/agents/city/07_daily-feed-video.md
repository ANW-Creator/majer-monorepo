# 07 — Daily Personal-Feed Video Agent

- **Säule:** Commercial (Sub-Bürger unter Social-Orchestrator `06`)
- **Typ:** Worker (täglich)
- **Quelle:** PDF S.84–96
- **Job:** 15s AI-Video täglich über eine Datenquelle → eigener privater YouTube-Channel. Default-Beispiel: Portfolio-Briefing. Pattern für JEDE tägliche Quelle.

## Flow (8 Phasen)
0 Welcome · 1 Env (node20, claude) · 2 Higgsfield-MCP install (share-link, `claude mcp list` verify, restart) + Anthropic key + neuer YT-Channel (kein Dev-Console/OAuth) · 3 **Persona-Builder** (6 Fragen → CHARACTER_NAME/DESCRIPTION/VOICE/IMAGE_URL/STYLE_PROMPT/ACTION/PERSONALITY) · 4 Datenquelle (7 Pfade, fetcher→`data/source.json` schema {summary, metrics}) · 5 `daily-run.md` (headless run) · 6 First-Run · 7 Cron 7:00 + subscribe · 8 optional VPS 24/7.

## Persona = soul.md-Äquivalent
CHARACTER_PERSONALITY (Cheerleader/Mentor/Smart-friend/Hype/Dry/Analyst) + VOICE_DESCRIPTION (gender/accent/age/tone — MUSS in jedem Prompt, sonst wechselt Stimme) + STYLE_PRESET (7 Presets: Rooftop/Penthouse/Mountain/Library/Sci-fi/Medieval/Anime-Tea) + ACTION. Kein Brand-Naming (IP-Filter).

## Video-Gen
Higgsfield MCP `generate_video`: model seedance_2_0, 9:16, 15s, resolution (480/720/1080p Kosten), generate_audio:true, reference_image. Poll job_status. `ip_detected`/`failed` → stop. Download → `~/Movies/daily-feed-{date}.mp4`.

## Datenquellen-Pfade
1 Portfolio (broker API) · 2 Weather (OpenWeatherMap) · 3 Inbox+Calendar (Gmail/GCal OAuth) · 4 Business-KPIs (Stripe/Plausible/Notion/Sheets) · 5 Health (Whoop/Oura) · 6 RSS-News · 7 Custom.
Pronunciation: gefuste Namen splitten ("Bit Tensor").

## Deps
Higgsfield MCP + credits (~$337/mo daily @1080p), Anthropic key, YT-Channel, ggf Hostinger VPS + youtubeuploader (Google OAuth einmalig).

## City-Integration
- Verkauft/promotet Produkte. Nutzt `app/content-studio/video-creation` + `shorts`.
- **Alternative/Ergänzung Open-Source:** `MoneyPrinterTurbo` (harry0703) für Short-Video-Gen ohne Higgsfield-Kosten — Heinrich will Geld-verdienenden UGC-Agenten. `ViMax` (HKUDS) für Video. → in `12` als Bürger-Kandidaten.
