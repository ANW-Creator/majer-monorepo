# Current Priorities

**Stand: 2026-05-29 — nach Abschluss Planungsphase + Recherche**

---

## Was steht — abgeschlossen

- Gründungsversammlung: ✅ (Heinrich, Bilal, Vater)
- Vereinsregistrierung: ✅ eingereicht, Amtsgericht Berlin-Charlottenburg
- Notar: ✅ vorhanden
- Monorepo-Cleanup: ✅ alle losen Dateien in richtige Ordner
- WebSearch/WebFetch: ✅ global aktiviert
- 7 Recherche-Agenten: ✅ abgeschlossen, Ergebnisse unter references/recherche-2026/
- Logo: ✅ Kandidat 4 (Serif + Dark Teal) in Canva gespeichert — Design ID: DAHKrA6cXUk
- Branding-Entscheidungen: ✅ Crimson Pro + DM Sans, #1a3d4d als Primärfarbe
- KI-Content-Stack: ✅ entschieden — Synthesia Creator + ElevenLabs (~67 EUR/Monat)
- 150 strategische Fragen: ✅ beantwortet (3 Runden)
- 50 gesellschaftliche Automatisierungs-Aspekte: ✅ ausgearbeitet

## Diese Woche (KW 23, 2026-06-01 bis 2026-06-07) — Fokus: Sichtbarkeit vor Ort

**Eine Aufgabe. Nichts anderes.**

### P0 — Events + Netzwerk (die ganze Woche)

Das Ziel: erste echte externe Verbindungen zu Menschen die mit Jugendarbeit, Bildung oder Vereinen in Berlin zu tun haben. Nicht am Schreibtisch — draußen.

**Erledigt:**
- [x] Domain: **majer-bildung.de** ✅ gekauft 2026-06-03
- [x] E-Mail: **vorstand@majer-bildung.de** + **schatzmeister@majer-bildung.de** ✅ via Proton

**Noch offen — Vereinssitz:**
- [ ] Vereinssitz/Domizil in Berlin sichern — E-Mails raus an Jugendzentren + Paritätischer

**Events finden und hingehen:**
- Bezirksamt Wedding/Mitte: offene Sprechstunden Jugendförderung, Bürgerbüros
- Jugendzentren Berlin-Wedding/Mitte: direkt hingehen, fragen ob Workshop-Kooperation möglich
- Meetup.com Berlin: Bildung, Civic Tech, Social Impact Events diese Woche
- Eventbrite Berlin: NGO-Networking, Vereinsgründungs-Workshops
- Facebook-Gruppen "Ehrenamt Berlin", "Vereine Berlin" → aktuelle Treffen
- Paritätischer Wohlfahrtsverband Berlin: Beratungsangebote für neue Vereine

**Was du beim Gespräch sagst:**
"Ich gründe gerade MAJER Digitale Bildung & Medienkompetenzen e.V. — wir bauen Medienkompetenzkurse für Jugendliche in Berlin, besonders für die die den Algorithmus nicht durchschauen. Wir suchen gerade erste Kooperationspartner für unsere Pilotworkshops."

**Dokumentiere jedes Gespräch:**
→ `decisions/log.md` — wen getroffen, was besprochen, nächster Schritt

---

### P1 — Danach (ab nächster Woche)
- Website visuell testen: localhost:3001, alle Seiten, dann Deployment vorbereiten
- Voice-Samples in `context/voice.md` eintragen (2–3 rohe Textproben)
- VPS-Deployment: SSH → docker-compose → Traefik + Pocketbase

### P2 — Vereinssitz-Adresse klären
Privatadresse, Anschriftservice (~20 EUR/Monat) oder Jugendzentrum Wedding als Domizil.
Entscheidung nötig bevor e.V.-Eintragung wirksam wird.

## 90-Tage-Ziele (bis 27. August 2026)

| Ziel | Messgröße | Frist |
|---|---|---|
| Website live | Öffentlich erreichbar | 01.06.2026 |
| Erstes Short veröffentlicht | TikTok/Instagram/YouTube | 07.06.2026 |
| Workshop 1 (Level 0: TA) durchgeführt | Teilnehmer > 1, dokumentiert | KW 24–25 |
| Workshop 2 (Level 1: Algorithmen) | Dokumentiert | KW 27–28 |
| Workshop 3 (Level 2: KI + No-Code) | Dokumentiert | KW 30–31 |
| Landesjugendplan-Erstentwurf | Fertig | 01.09.2026 |
| Discord aktiv | Erste externe Mitglieder | KW 23 |
| Synthesia + ElevenLabs aktiv | Erster Avatar-Test | KW 23–24 |
| Vereinskonto eröffnet | Nach e.V.-Eintragung | Sobald Eintragung kommt |

## Was NICHT jetzt dran kommt

- Agenten/Bots deployen → erst nach Website live
- n8n Produktions-Workflows → erst nach VPS live
- Unternehmens-Partner ansprechen → nach Workshop 1 + Sichtbarkeit
- Politische Kontakte (Abgeordnetenhaus) → nach Website + erstem Workshop
- LJP-Antrag einreichen → Stichtag ~31.10.2026, Erstentwurf bis 01.09.

## Entscheidungslog (diese Phase)

| Datum | Entscheidung |
|---|---|
| 2026-05-25 | Logo: Kandidat 4 (Serif + Dark Teal) gewählt |
| 2026-05-25 | KI-Content: Synthesia Creator + ElevenLabs (kein HeyGen) |
| 2026-05-25 | Domain-Priorität: majer-ev.de (Rang 1) bei Hetzner |
| 2026-05-25 | AIS-OS: nicht adoptiert — majer-monorepo bleibt das System |
| 2026-05-29 | Zweite Säule definiert: gesellschaftliche Automatisierung (50 Aspekte ausgearbeitet) |
| 2026-05-29 | Pädagogisches Fundament final: TA → Säule 1 verpflichtend, Säulen 2–6 frei |
