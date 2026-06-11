# Slideshow- + Video-Pipeline (Stand 2026-06-11, verifiziert)

## Slideshow-Produktion via Canva MCP — Plan A (getestet, funktioniert)

Verifizierter Workflow (Test: Design DAHMTQfB-gE, PNGs in `.tmp/slides/`):

1. **Layout generieren**: `generate-design` (design_type: `instagram_post`, 1080×1350) mit Stil-Beschreibung (Petrol #1a3d4d, Creme-Serifen, keine Stockfotos). Liefert 4 Kandidaten.
2. **Design erstellen**: `create-design-from-candidate`
3. **Text exakt setzen**: `start-editing-transaction` → `perform-editing-operations` mit `replace_text` pro Element → `commit-editing-transaction`
4. **Export**: `export-design` (PNG, 1080×1350) → URL per curl laden

**Kritischer Befund:** `generate-design` kann KEINEN exakten Wortlaut — die KI erfindet Text
("Scrollass von WhatsApp und Cavermeer", "1. Juni, Donnerstag / 2. 5PM-7PM"). Deshalb gilt immer:
**Generierung = nur Layout. Wortlaut = immer per `replace_text` nachziehen.** Niemals ungeprüft posten.

Effizienter für Serien: EIN gutes Layout einmal generieren, als Vorlage behalten (`copy-design`),
pro neuem Slide nur Texte ersetzen. Konsistenter Look, schneller, keine Generierungs-Lotterie.

- Plan B (falls Canva-Limits/API blockt): HTML/CSS-Template + Playwright-Screenshot (Playwright liegt im jarvis-venv). Kostenlos, unbegrenzt, exakter Text nativ.
- Plan C (minimal): Canva-Web-UI manuell mit Brand-Template.

## Video kostenlos — Weg festgehalten (noch nicht gebaut)

Slides (PNGs) + Voiceover + FFmpeg = MP4. Kein neues Abo nötig:

1. Skript je Slide → ElevenLabs TTS (bezahlt vorhanden, Voice-ID in `tools/jarvis/config.json`)
2. `ffmpeg` Bildsequenz + Audio: pro Slide ein Segment (Bilddauer = Audiodauer), concat, 1080×1920 mit Padding für 9:16
3. Untertitel: aus Skript als .srt brennen (`-vf subtitles=`)

Plan B Video: CapCut Desktop (kostenlos) manuell aus den PNGs. Plan C: reine Slideshow ohne Video posten — Insta/TikTok-Carousels performen für Wissens-Content ohnehin stark.

## Kostenlose KI-Bilder — Rechercheergebnis (Quellen unten, Limits vor Verlass prüfen)

| Option | Kosten | Limit | Einschätzung |
|---|---|---|---|
| Google Gemini (Imagen) | 0 EUR | Free Tier, Limits variabel | bestes Fotorealismus-Niveau gratis |
| Stable Diffusion lokal (Mac: Draw Things / DiffusionBee) | 0 EUR | unbegrenzt | bester Dauerbetrieb, Setup-Aufwand einmalig |
| FLUX.1 schnell (gehostet, z.B. Replicate) | ~0,003 USD/Bild | pay-per-use | quasi-gratis bei kleinen Mengen |
| Ideogram | 0 EUR | ~10/Tag | gut für Typografie-Bilder |
| Adobe Firefly | 0 EUR | ~25 Credits/Monat | kommerziell sicher lizenziert |

Empfehlung MAJER: Slides brauchen meist KEINE KI-Bilder (Typografie + Brand-Farben reichen, siehe Test-Slides). Wenn doch: erst Gemini Free Tier, für Masse Stable Diffusion lokal.

Quellen (2026-06-11 via WebSearch, Zahlen dort verifizieren):
- https://wavespeed.ai/blog/posts/best-ai-image-generators-2026/
- https://www.edenai.co/post/top-free-image-generation-tools-apis-and-open-source-models
- https://zplatform.ai/best-ai-tools/best-free-ai-image-generators/
