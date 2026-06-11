---
name: media-ingest
description: Lädt TikTok-/Instagram-/YouTube-Links via yt-dlp herunter, extrahiert Metadaten + Transkript und erstellt eine Analyse-Note im Vault (40-Vorbilder/). Trigger - Heinrich schickt eine tiktok.com-, instagram.com-, youtube.com- oder youtu.be-URL im Chat, "analysier das video", "lad das runter", "vorbild speichern", "/media-ingest URL".
---

# Media-Ingest — Vorbilder-Analyse-Pipeline

Wenn Heinrich einen Social-Media-Link schickt, läuft IMMER dieser Ablauf. Kein Nachfragen ob er Ingest will — der Link IST der Auftrag.

## Ablauf

1. **Script ausführen** (System-python3 hat yt-dlp):
   ```bash
   cd /Users/heinrich/dev/majer-monorepo && python3 tools/media_ingest.py "<URL>"
   ```
   - Instagram-Fehler ("login required")? → erneut mit `--cookies-browser chrome`
   - Nur Recherche ohne Video-Datei nötig? → `--no-download`

2. **Note lesen**: Script-Output nennt den Pfad (`40-Vorbilder/...md`). Note vollständig lesen (Beschreibung + Transkript).

3. **Analyse ausfüllen** (Pflicht, sofort, via Edit auf der Note):
   - **Hook**: Was passiert in den ersten 3 Sekunden? Wörtlich zitieren.
   - **Format**: Slideshow / Talking Head / Voiceover / Text-Overlay / Mischform. Schnittfrequenz, Untertitel-Stil.
   - **CTA**: Was soll der Zuschauer tun? Wo platziert (Anfang/Ende/Caption)?
   - **Warum es funktioniert**: Mechanik benennen (Curiosity Gap, Pattern Interrupt, Listicle, Kontroverse ohne Wertung, Social Proof). Keine Meinung, nur Mechanik.
   - **Übertragbar auf MAJER?**: Konkret — welches der 30 Workshop-Themen (Vault/20-Curriculum/curriculum-5-saeulen.md) passt zu diesem Format?
   - Frontmatter `analysiert: nein` → `analysiert: ja` setzen.

4. **Bestätigen**: Eine Zeile an Heinrich — Creator, Hook-Typ, Format, übertragbar ja/nein.

## Regeln

- Downloads liegen in `.tmp/media/` (gitignored). NUR für private Analyse — niemals re-posten, niemals Material weiterverwenden (Urheberrecht).
- Notes enthalten keine personenbezogenen Daten außer öffentlichem Creator-Namen (DSGVO).
- Mehrere Links in einer Nachricht: alle nacheinander ingesten, eine Sammel-Bestätigung.
- Script-Fehler: Error-Trace vollständig zeigen (HARD_RULE 5), nicht still weitermachen.