# Vorbilder & Case Studies — Ingest Index

## Übersicht: Zapiwala AI Video-Serie (Juni 2026)

Diese Sammlung dokumentiert 5 Video-Fallstudien vom Creator **zapiwala ai**, die demonstrieren, wie moderne No-Code/Low-Code AI-Stacks für Content Creation, Channel Building und App Development genutzt werden.

**Status:** Metadaten + Beschreibungen eingeholt. Videos selbst sind (YouTube-seitig) blockiert für Transkription. Analyse-Notes pro Video verfasst.

---

## Video-Summaries (nach Komplexität)

| Video-ID | Titel | Duration | Views | Kategorie | Relevanz für MAJER |
|---|---|---|---|---|---|
| **eBXx4UbqQ-I** | How I Make Viral AI Videos for FREE in 8 Minutes | 485s | 17.5K | **Content Creation** | 30-Content-Studio, Tool-Stack |
| **WVT2FCjhDDY** | Claude Code (Free Plan) + YouTube = $77,000/Month | 747s | 55.8K | **Workflow Automation** | 30-Content-Studio, System Design |
| **c8TE0T_LLt4** | I Created a Long AI Video using Google Flow… | 602s | 34.7K | **Production Quality** | 20-Curriculum, Langform |
| **4itY-VI7QSE** | I Cloned a YouTube Channel with Claude Code | 1100s | 76.2K | **Channel Replication** | 30-Content-Studio, Scaling |
| **p28qPYMOSzw** | Forget Coding. Built a Full Stack AI SaaS | 445s | 19.2K | **App Development** | 50-Technik, MVP Alternatives |

---

## Cross-Cutting Themes

### 1. Zero-Budget Ethos
Alle 5 Videos betonen kostenlosen/gratis-Stacks:
- Google Flow, Meta AI, ElevenLabs, Claude Code (Free)
- Keine Paid Subscriptions als Bottleneck
- **Für MAJER:** Non-Profit kann ohne Budget experimentieren

### 2. Wiederholbarkeit > Kreativität
- Videos 1, 2, 4 zeigen **Systemdenken:** "Baue ein System, das 100x läuft"
- Nicht "Mache ein cooles Video", sondern "Mache einen Workflow, der Videos macht"
- **Für MAJER:** Curriculum-Automatisierung, Skalierung auf mehrere Vereine

### 3. Claude Code als Orchestrator
- Video 2 & 4: Claude Code nicht als Coding-Tool, sondern als **Workflow-Manager**
- Claude generiert Scripts, Prompts, Analysen
- **Für MAJER:** majer-tech-architect skill — Claude als Content-AI, nicht nur Dev-AI

### 4. Multi-Plattform-Thinking
- Videos nutzen Kombinationen: Google Flow + Claude + ElevenLabs + Zoer
- Kein monolith tool, sondern **API-Komposition**
- **Für MAJER:** n8n-Workflows können ähnlich komponiert werden

---

## Einsatzpotenziale für MAJER

### 30-Content-Studio (Hochste Priorität)
- **Video 1 + 2:** Vorlage für automatisierte Trainingsvideos
- **Video 4:** Template für Curriculum-Channel-Replikation (zB. auf Partner-Websites)
- **Aktion:** Workflows in n8n-Katalog integrieren

### 20-Curriculum (Hoch)
- **Video 3:** Langform-Module mit konsistenten Charakteren/Moderatoren
- **Video 1 + 2:** Automatische Visualisierung von Text-Lektionen
- **Aktion:** Piloten für 3-5 Kurse, Google Flow testen

### 50-Technik (Mittel)
- **Video 5:** Zoer AI als Rapid-Prototyping-Option
- **Vorsicht:** Vendor Lock-in, DSGVO-Kompliance
- **Aktion:** Für MVPs evaluieren, nicht für Production-Systeme

### 10-Verein (Gering)
- **Indirekt:** All diese Automationen = Kostenreduktion für Verein-Budget
- Mehr Content mit gleicher Ressource

---

## Transkriptions-Status

**Problem:** YouTube blockiert Videos mit SABR-Streaming + fehlenden Subtitles-Access.

**Optionen zur Auflösung:**

1. **Whisper Lokal** (Open-source)
   - Externe Audio-Extraktion (falls möglich)
   - Dann Whisper auf local system

2. **Google Cloud Speech-to-Text**
   - Mit Google Flow integration wäre sinnvoll
   - Kostenlos für erste 60 Minuten/Monat

3. **Reverse-Engineering from Descriptions**
   - Zapiwala.ai bietet oft detailed descriptions + Timestamps
   - Manuelle Transkription aus Beschreibung + Chapters + Prompts möglich

4. **YouTube Transcript API (fallback)**
   - Falls YouTube auto-captions verfügbar, können diese abgerufen werden
   - Nicht garantiert, aber worth trying

---

## Nächste Schritte

### Sofort (Heute)
- [x] Metadaten + Descriptions herunterladen
- [x] Analyse-Notes pro Video schreiben
- [ ] Versuchen, Transkripte via YouTube Transcript API zu pullen

### Diese Woche
- [ ] Google Flow testen (Video 3 workflow)
- [ ] Claude Code + YouTube workflow prototypen (Video 2)
- [ ] n8n Integrationen skizzieren

### Diese Saison
- [ ] Pilot-Curriculum-Module mit autoisierten Visuals erstellen
- [ ] Content-Studio-System dokumentieren
- [ ] Zoer AI evaluieren (mit Datenschutz-Review)

---

## Ordnerstruktur
```
40-Vorbilder/
├── INDEX.md (diese Datei)
├── ingest/
│   ├── eBXx4UbqQ-I/
│   │   ├── *.description
│   │   ├── *.info.json
│   │   └── ANALYSE.md
│   ├── WVT2FCjhDDY/
│   │   ├── *.description
│   │   ├── *.info.json
│   │   └── ANALYSE.md
│   ├── c8TE0T_LLt4/
│   │   ├── *.description
│   │   ├── *.info.json
│   │   └── ANALYSE.md
│   ├── 4itY-VI7QSE/
│   │   ├── *.description
│   │   ├── *.info.json
│   │   └── ANALYSE.md
│   └── p28qPYMOSzw/
│       ├── *.description
│       ├── *.info.json
│       └── ANALYSE.md
└── (Weitere Vorbilder später)
```

---

## Creator-Profil: Zapiwala AI

- **Channel Focus:** No-Code AI Automation, YouTube Growth Hacking, Content Creation
- **Style:** Fast-paced tutorials, practical demos, replicable workflows
- **Audience:** Non-technical creators, YouTube side hustlers, automation enthusiasts
- **Niche:** Intersection of AI + Creator Economy
- **Production Quality:** High - professional editing, clear explanations, demo-heavy
- **Tools Promoted:** Google Flow, Claude Code, ElevenLabs, Zoer AI, Meta AI

---

**Erstellt:** 2026-06-12  
**Quelle:** YouTube Video Ingestion  
**Nächster Update:** Nach Transkription der Videos
