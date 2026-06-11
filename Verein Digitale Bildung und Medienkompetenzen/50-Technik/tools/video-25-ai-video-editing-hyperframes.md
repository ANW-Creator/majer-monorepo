# Video 25 — KI Video-Editing ohne Schnittprogramm (Hyperframes + VideoUS)

**Video-ID:** _7bhJYTi5e0
**URL:** https://youtu.be/_7bhJYTi5e0
**Sprache:** de
**Kanal:** Julian Ivanov (DE-Creator)

---

## Kernthese

Videos komplett ohne Schnittprogramm produzieren: Claude Code steuert drei spezialisierte Tools (VideoUS, Hyperframes, Claude Design) über ein gemeinsames CLAUDE.md. Ergebnis: vollständig geschnittenes Video mit Branding, Untertiteln und Motion Graphics — nur durch natürlichsprachige Anweisungen.

---

## Drei-Tool-Stack

| Tool | Funktion | Besonderheit |
|---|---|---|
| **VideoUS** | Video-Schnitt | Hört auf Audio, nicht Video. 11 Labs transkribiert Wort für Wort mit Zeitstempeln. Claude erkennt Pausen/Versprecher/Retakes. |
| **Hyperframes** | Animationen (HTML→MP4) | Open Source von Hayen. Basiert auf HTML/CSS/JS. Claude kennt HTML nativ. Rendert bis 4K. Hat Komponentenkatalog. |
| **Claude Design** | Brand-System + Animation-Generierung | cloud.ai/design. Design-System aus Branding-Input. Exportiert als HTML. Besser für Motion Graphics als Hyperframes. |

---

## Workflow (Schritt für Schritt)

1. **Setup**: SETUP.md → Claude Code installiert FFmpeg, Node.js, Hyperframes, VideoUS. Fragt nach 11 Labs API Key.
2. **Brand-System**: Claude Design → Farben/Fonts/Assets eingeben → Export als ZIP → Claude integriert in Projektordner.
3. **Video cuttten**: `Hey Claude, bearbeite dieses Video` + Datei referenzieren → VideoUS transkribiert via 11 Labs → Claude schneidet → HD-Preview → bei OK: 4K rendern.
4. **Animationen**: Entweder Hyperframes direkt (aus Transcript) oder Claude Design (Transkript + Timestamps) → HTML exportieren → Hyperframes rendert HTML über Video.
5. **Externe Komponenten**: Jede HTML-Komponente von z.B. 21st.dev direkt in Video integrierbar.

---

## Relevanz für Heinrich

- **Content-Produktion für MAJER e.V.**: Lernvideos, Erklärvideos ohne Schnittprogramm
- **Social Media Repurposing**: Clips automatisch mit Branding versehen
- **MAJER Brand-System** liegt bereits vor → sofort einsatzbereit

---

## Aufgabenstellung an Claude (Self-Task)

Wenn Heinrich ein Video bearbeiten lassen will:
1. VideoUS installiert? → `tools/jarvis/tools/video_edit.py` als Tool implementieren
2. MAJER Brand-System aus `docs/brand-identity.md` in Claude Design hochladen
3. Workflow: Video → VideoUS-Schnitt → Claude Design HTML → Hyperframes Render
4. Als Jarvis-Tool: `edit_video(path, instructions)` → gibt Pfad zum fertigen Video zurück

