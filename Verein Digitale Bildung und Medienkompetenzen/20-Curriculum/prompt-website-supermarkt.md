# Claude-Prompt: MAJER-Website als Supermarkt (spielerisches Konzept-Portal)

> Verwendung: Diesen Prompt komplett in eine neue Claude-Code-Session kopieren (Plan Mode an).
> Heinrichs Kernidee bleibt unverändert — Claude darf Struktur schärfen, nicht das Konzept umbauen.
> Demo-Ziel: in Kürze lauffähig vorzeigbar (Senat, Lehrer, Förderer, Info-Tage).

---

## PROMPT (ab hier kopieren)

Du baust die Website des gemeinnützigen Vereins MAJER Digitale Bildung & Medienkompetenzen e.V.
(Berlin-Wedding) in `apps/verein` (Next.js 15, App Router, TypeScript strict) um. Lies zuerst:
`Vault/50-Technik/website-plan.md`, `Vault/10-Verein/brand-identity.md`,
`Vault/10-Verein/dsgvo-checkliste.md`, `Vault/20-Curriculum/curriculum-5-saeulen.md`,
`context/work.md`. Vault = Ordner `Verein Digitale Bildung und Medienkompetenzen/`.

### Das Kernkonzept (NICHT verändern, nur umsetzen)

Die Seite ist aufgebaut **wie ein Supermarkt**, nicht wie ein Blog:

1. **Erster Eindruck:** Die Seite lädt mit einer kurzen, einzigartigen Atmosphäre (Ladeanimation
   die Stimmung aufbaut — ruhig, hochwertig, Petrol #1a3d4d, Serifen-Typo Crimson Pro).
   Danach öffnet sich der "Markt".
2. **Das Regal:** Das allererste was ein Besucher sieht, ist ein Grid aus **Icons/Kacheln**.
   Jede Kachel = ein Projekt, eine Geschichte, ein Konzept des Vereins (Quelle: die 30 Workshops
   aus curriculum-5-saeulen.md). Man kann sofort anfangen zu **spielen** — kein Scrollen durch Texte.
3. **Jede Kachel ist ein kleines Spiel:** Klick öffnet eine interaktive Mini-Prüfung zum Konzept.
   Die Prüfung **passt sich an**: je nach Antworten nimmt der Nutzer verschiedene **Routen**
   (leicht/mittel/schwer). Wer durchkommt, schaltet etwas frei oder bekommt die Erklärung
   des Konzepts dahinter.
4. **Hinweise kosten Punkte:** Lösungen und Hinweise sind verfügbar, aber nur gegen Abzug
   der Punkte, die der User in dem Moment hat (Wett-Mechanik). Punkte sind Spielwährung,
   kein Account-Zwang.
5. **Navigation:** Oben links Mitgliederportal-Zugang (nach Zielgruppen), Home-Button.
   Reduziert. Kein Blog-Layout, keine Beitragslisten auf der Startseite.
6. **Alles interagiert:** Kacheln reagieren auf Hover/Fokus, der Markt fühlt sich lebendig an.
7. **Zwei Gesichter, eine Seite:** Für Jugendliche das Spiel. Für **Investor / Lehrer / Senat /
   Mitwirkende** eine deutlich professionellere Sicht mit anderem Ziel (Konzept, Kompetenzen,
   Wirkung, Förderlogik) — über das vorhandene Persona-System (4 Zielgruppen, Cookie-Persistenz),
   NICHT als zweite Website.
8. **Alles kostenlos zugänglich:** Themen, Kurse, Inhalte frei verfügbar. Das trägt den
   Insta-Outreach: Content zeigt ein Konzept an, CTA führt auf die zugehörige Kachel.

### Blöcke — jeder einzeln beantworten und abnehmen lassen, bevor gebaut wird

**Block 1 — Demo-Schnitt (zuerst!).** Was steht in der Demo, die in Kürze funktionieren muss:
Lade-Atmosphäre + Markt-Grid mit allen 30 Kacheln (Platzhalter-frei: jede Kachel hat Titel +
Säulen-Farbe + 1-Satz-Teaser aus curriculum-5-saeulen.md) + DREI voll spielbare Kacheln
(eine pro Schwierigkeitsroute) + Persona-Umschalter + professionelle Senat-Sicht für genau
diese drei Konzepte. Mehr nicht. Definition of Done: `pnpm build` fehlerfrei, alle drei Spiele
auf Handy durchspielbar, Senat-Sicht druckbar/präsentierbar.

**Block 2 — Spielmechanik.** Punkte-Logik (Startpunkte, Hinweis-Kosten, Wett-Einsatz),
Routen-Verzweigung (adaptiv nach richtigen/falschen Antworten), Freischalt-Logik.
Zuerst als Zustandsdiagramm vorlegen, dann implementieren.

**Block 3 — Inhalte-Pipeline.** Wie kommt ein Workshop aus curriculum-5-saeulen.md in eine
Kachel? Ein wiederverwendbares Schema (JSON/MDX pro Konzept: Titel, Säule, Fragenbaum,
Erklärung, Quellen). Struktur bleibt stabil, nur Abzweigungen variieren — damit alle 30
Workshops ohne Neubau eingepflegt werden können.

**Block 4 — Zielgruppen-Sichten.** Jugendliche (spielerisch), Lehrer (Einsatz im Unterricht,
Kompetenz-Zuordnung), Senat/Förderer (Wirkungslogik: WER lernt WAS WIE WO WANN, welche
Kompetenz wird verstärkt — Lernkompetenz, Ich-Kompetenz, Sozialkompetenz, Sach-/Fachkompetenz,
lernmethodische Kompetenz), Mitwirkende (Mitmachen ohne Geld — Mitgliedsbeitrag ist 0 EUR,
siehe context/work.md, NIEMALS Beiträge erfinden).

**Block 5 — Recht + Datenschutz (vor Launch zwingend).**
- DSGVO: Demo speichert NICHTS serverseitig. Punktestand/Fortschritt nur im Browser
  (localStorage ist hier zulässig — das Verbot im Monorepo gilt Auth-Tokens). Keine Cookies
  außer Persona-Wahl. Kein Tracking. Später (Accounts via Pocketbase): Einwilligung,
  Datenminimierung, Löschkonzept — dsgvo-checkliste.md abarbeiten.
- Pflichtseiten: Impressum + Datenschutzerklärung (waren in apps/verein vorhanden, im Working
  Tree aktuell gelöscht — wiederherstellen, ohne sie geht nichts live).
- Urheberrecht: nur eigene Inhalte/Grafiken, KI-Bilder nur aus Quellen mit kommerziell
  nutzbarer Lizenz.
- Jugendschutz: keine Datenabfrage von Minderjährigen in der Demo.

**Block 6 — Finanzen.** Demo-Betrieb kostenlos halten: bestehender Hostinger-VPS, keine neuen
Abos, Canva/vorhandene Tools für Assets. Aufstellen: was kostet Launch (Domain läuft bereits:
majer-bildung.de), was kostet Skalierung (Pocketbase auf VPS = 0 EUR zusätzlich), ab welchem
Punkt braucht es Fördergeld. Keine Zahlen erfinden — nur belegbare Posten.

**Block 7 — Anbindung Social Media.** Jede Kachel hat eine teilbare URL (Deep Link), damit
Insta/TikTok-CTAs ("Link in Bio → spiel das Konzept") direkt auf eine Kachel führen.
UTM-frei und tracking-frei in der Demo.

### Arbeitsregeln
- HARD_RULES gelten (Pre-Change-Protocol, keine Platzhalter, DoD pro Block, HITL).
- ERROR_LOG lesen: keine erfundenen Statistiken, keine Alleinstellungs-Behauptungen,
  Mitgliedsbeitrag 0 EUR nicht anfassen.
- Design-Wissen nutzen: Skill `frontend-design`, Vault/50-Technik/tools/video-08, video-19,
  video-23 (Website-Qualität) VOR dem ersten Pixel lesen.
- Reihenfolge: Block 1 planen → Heinrich nickt ab → bauen → erst dann Block 2 usw.

## ENDE PROMPT
