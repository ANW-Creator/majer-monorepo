# 40-Vorbilder: Case Studies & Learning Materials

Dieser Bereich dokumentiert erfolgreiche Content Creation und Automation Patterns, die für MAJER relevante Erkenntnisse liefern.

## Was gehört hier hin?

- **Video-Fallstudien** von Creators mit bewährten No-Code/Low-Code Workflows
- **Creator-Analysen** (Tools, Nischen, Revenue Models)
- **Technische Deep-Dives** (Workflows, Automationen, Tool-Kombinationen)
- **Lessons Learned** für MAJER-Curriculum und Content-Studio

## Struktur

```
40-Vorbilder/
├── INDEX.md                           # Gesamt-Übersicht aller Vorbilder
├── README.md                          # Diese Datei
├── TRANSKRIPTIONS-STATUS.md           # Fallback-Strategien für Video-Transkripte
├── ingest/
│   ├── {VIDEO_ID}/
│   │   ├── ANALYSE.md                 # Kurze Lern-Note pro Video
│   │   ├── {title}.description        # Video-Beschreibung (von yt-dlp)
│   │   ├── {title}.info.json          # YouTube Metadaten (von yt-dlp)
│   │   └── (transcript.vtt)           # Optional: Transkript (wenn verfügbar)
│   └── ...
└── (Weitere Orga später)
```

## Zapiwala AI Video-Serie (Juni 2026)

5 Videos über No-Code Automation für Content Creation und App Development.

**Creator:** [zapiwala ai](https://www.youtube.com/c/zapiwalaai) — 100K+ Subs, fokus auf AI Automation + Creator Economy

### Videos in dieser Serie

| ID | Titel | Duration | Views | Status |
|---|---|---|---|---|
| eBXx4UbqQ-I | How I Make Viral AI Videos for FREE in 8 Minutes | 8min | 17K | Analysiert |
| WVT2FCjhDDY | Claude Code (Free Plan) + YouTube = $77K/Month | 12min | 55K | Analysiert |
| c8TE0T_LLt4 | I Created a Long AI Video using Google Flow... | 10min | 34K | Analysiert |
| 4itY-VI7QSE | I Cloned a YouTube Channel with Claude Code | 18min | 76K | Analysiert |
| p28qPYMOSzw | Forget Coding. I Built Full Stack AI SaaS... | 7min | 19K | Analysiert |

**Gesamtstatistik:** 55 Minuten Videomaterial, 200K+ Views, 5 unterschiedliche Technologie-Stacks

## Wie man diese Inhalte nutzt

### Für 20-Curriculum (Bildung)
- Video 3 (Google Flow) für Multimedia-Lernmodule
- Video 1 & 2 als Templates für automatisierte Schulungsvideos

### Für 30-Content-Studio
- Video 2 als Workflow-Template (Claude + Google Flow + ElevenLabs)
- Video 4 als Vorlage für Channel-Replikation (Partner-Channels)

### Für 50-Technik (Infrastruktur)
- Video 5 (Zoer AI) als Rapid-Prototyping-Alternative
- Alle: n8n-Integration patterns

### Für 10-Verein (Business)
- Zeigt Zero-Budget Content Strategies für Non-Profits
- Demonstrates Skalierbarkeit ohne Production-Team

## Transkriptions-Status

**Problem:** YouTube blockiert Subtitle-Abrufe mit PO-Token Fehler. Alle 5 Videos sind derzeit nicht transkribierbar via yt-dlp oder YouTube Transcript API.

**Fallback-Optionen:** → siehe TRANSKRIPTIONS-STATUS.md

**Priorisierung:**
1. Video 4 (18min, 76K Views, komplexe Tutorial)
2. Video 2 (12min, 55K Views, workflow-heavy)
3. Video 3 (10min, Google Flow specific)
4. Video 5 (7min, high-level overview)
5. Video 1 (8min, tool-listing)

## Quellen & Links

- **Creator YouTube:** zapiwala.ai
- **Master Prompts:** zapiwala.ai/s/* (verschiedene)
- **Tools erwähnt:** Google Flow, Claude Code, ElevenLabs, Meta AI, Zoer AI, n8n
- **Video Pages:** [YouTube Playlist](https://www.youtube.com/c/zapiwalaai)

## Lizenz & Attribution

Alle Video-Beschreibungen + Analysen sind basierend auf öffentlich verfügbaren YouTube-Metadaten.
Originale Video-Inhalte gehören zapiwala ai.
Analyse-Notes gehören MAJER e.V. und sind intern zu nutzen.

## Wie man neue Videos hinzufügt

```bash
# 1. Video-ID identifizieren (z.B. "ABC123def45")
VID_ID="ABC123def45"

# 2. yt-dlp metadata harvesten
mkdir -p ingest/${VID_ID}
cd ingest/${VID_ID}
python3 -m yt_dlp --skip-download --write-info-json --write-description \
  https://www.youtube.com/watch?v=${VID_ID}

# 3. ANALYSE.md schreiben
# → Nutze Struktur aus bestehenden Analysen

# 4. INDEX.md aktualisieren
# → Füge Video zur Tabelle hinzu
```

---

**Letzter Update:** 2026-06-12  
**Verantwortlich:** Claude Code Agent (feat/agent-city branch)  
**Nächste Phase:** Transkription + Integrationen in n8n/Content-Studio Workflows
