# Die 1000 Fragen — Konzept und Architektur
**Version:** 0.4 (Fragen #001–#250 vollständig)
**Status:** Aktiv — Fragen #001–#250 gesetzt, #251+ in Entwicklung
**One source of truth:** Jede Frage speist Videos, Portal, Website und kommerzielle Produkte gleichzeitig

---

## Was sind die 1000 Fragen?

Die 1000 Fragen sind die inhaltliche Basis des gesamten MAJER-Projekts. Sie sind:

1. **Video-Content-Bank:** Jede Frage wird ein Short-Video (60s) und ggf. ein Longform-Video
2. **Lern-Curriculum im Portal:** Mitglieder arbeiten sich durch Fragen als strukturierten Lernpfad
3. **Öffentliches Wissens-Archiv:** Jede Frage + Antwort wird eine öffentliche Seite auf der Website (SEO + Bildungsressource)
4. **Kommerzielles Fundament:** Gebündelte Fragen werden zu Workshop-Modulen, Kursen, Lizenzprodukten

Die 1000 Fragen existieren noch nicht vollständig — sie werden über 2–3 Jahre aufgebaut. Dieses Dokument definiert die Architektur und enthält den Katalog mit den ersten 250 Fragen.

---

## Warum 1000?

1000 Fragen sind:
- **Volumenstark:** 1000 Videos + 1000 Website-Seiten = unmittelbares SEO-Fundament
- **Vollständig:** 3 Bereiche × ~333 Fragen decken das Themenfeld umfassend ab
- **Nachweisbar:** Kein anderer Verein in DE hat ein öffentliches, durchnumeriertes Wissens-Archiv zu digitaler Kompetenz
- **Realistisch:** 300 Videos/Jahr bei 5/Woche — in 3 Jahren erreichbar

---

## Architektur: 3 Bereiche × ~333 Fragen

```
1000 Fragen
    │
    ├── Bereich 1: Sich selbst kennen      (~333 Fragen, #001–333)
    │       Transaktionsanalyse, Impulskontrolle, Selbstwahrnehmung,
    │       Kommunikation, Emotionen, Entscheidungen
    │
    ├── Bereich 2: Digitale Welt verstehen (~333 Fragen, #334–666)
    │       Algorithmen, Geschäftsmodelle, KI-Mechaniken, Datenschutz,
    │       Aufmerksamkeitsökonomie, Filter Bubbles, Surveillance
    │
    └── Bereich 3: Werkzeuge nutzen        (~334 Fragen, #667–1000)
            App-Entwicklung, Prompt Engineering, Automatisierung,
            No-Code, kritisches Tech-Denken, Bauen mit Zweck
```

---

## Fragen-Format (Schema)

Jede Frage hat folgende Eigenschaften:

```
ID:          #001 (dreistellig, fortlaufend)
Frage:       "Was ist Transaktionsanalyse?"
Bereich:     1 / 2 / 3
Schwierigkeit: Einstieg / Vertiefung / Experte
Zielgruppe:  Schüler / Student / Lehrer / Förderer / Alle
Tags:        [transaktionsanalyse, selbstwahrnehmung, psychologie]
Status:      offen / skript-bereit / aufgenommen / live
Verknüpfte Fragen: #002, #003 (folge-Fragen)
```

In Pocketbase: Kollektion `tausend_fragen` (→ packages/db/ Schema)

---

## Fragen-Katalog: #001–#250

### Bereich 1: Sich selbst kennen (#001–010)

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 001 | Was ist Transaktionsanalyse — und warum ist sie relevant für den digitalen Alltag? | Einstieg | Alle |
| 002 | Was sind die drei Ich-Zustände nach Eric Berne? | Einstieg | Alle |
| 003 | Wie erkenne ich, aus welchem Ich-Zustand ich gerade handle? | Einstieg | Alle |
| 004 | Was ist die 3-Sekunden-Pause — und wie übt man sie? | Einstieg | Alle |
| 005 | Warum reagieren Menschen auf Nachrichten anders als auf direkte Gespräche? | Einstieg | Alle |
| 006 | Was passiert in meinem Gehirn wenn ich ein "Like" bekomme? | Einstieg | Schüler/Student |
| 007 | Was ist FOMO und warum ist es ein algorithmisches Produkt? | Einstieg | Schüler/Student |
| 008 | Wie beeinflusst Schlafmangel meine Entscheidungsfähigkeit? | Einstieg | Alle |
| 009 | Was ist der Unterschied zwischen Reaktion und Entscheidung? | Einstieg | Alle |
| 010 | Warum vergleiche ich mich auf Instagram — und wie höre ich damit auf? | Einstieg | Schüler |

### Bereich 2: Digitale Welt verstehen (#011–020)

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 011 | Wie verdient TikTok Geld — und was bedeutet das für meinen Feed? | Einstieg | Alle |
| 012 | Was ist ein Empfehlungsalgorithmus und wie entscheidet er was ich sehe? | Einstieg | Alle |
| 013 | Warum sehe ich immer Inhalte die meine Meinung bestätigen? | Einstieg | Alle |
| 014 | Was ist eine Filter Bubble — und wie erkenne ich, ob ich in einer bin? | Einstieg | Alle |
| 015 | Wie antwortet eine KI eigentlich — und warum täuscht sie sich manchmal? | Einstieg | Alle |
| 016 | Was ist der Unterschied zwischen KI-generierten und echten Bildern? | Einstieg | Alle |
| 017 | Warum kostet das Scrollen nichts — und was ist der echte Preis? | Einstieg | Alle |
| 018 | Was ist Surveillance Capitalism — einfach erklärt? | Vertiefung | Student/Lehrer |
| 019 | Wie funktioniert eine Google-Anzeige technisch? | Vertiefung | Student |
| 020 | Was macht YouTube mit meinen Daten wenn ich ein Video anschaue? | Einstieg | Alle |

### Bereich 3: Werkzeuge nutzen (#021–030)

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 021 | Wie baut man in einem Tag eine erste App — ohne Programmierkenntnisse? | Einstieg | Schüler/Student |
| 022 | Was ist Prompt Engineering — und warum ist es eine Schlüsselkompetenz? | Einstieg | Alle |
| 023 | Wie erkenne ich ob eine KI-Antwort vertrauenswürdig ist? | Einstieg | Alle |
| 024 | Was ist Automatisierung — und wo scheitert sie? | Einstieg | Alle |
| 025 | Was ist ein Webhook — in 3 Sätzen erklärt? | Vertiefung | Student |
| 026 | Wie setzt man ein reales Problem in eine App-Idee um? | Einstieg | Schüler/Student |
| 027 | Was ist der Unterschied zwischen Programmieren und Vibe Coding? | Einstieg | Alle |
| 028 | Wie baue ich einen einfachen Chatbot ohne Code? | Einstieg | Schüler/Student |
| 029 | Wann sollte man KI nutzen — und wann nicht? | Einstieg | Alle |
| 030 | Was macht einen guten Prompt aus? | Einstieg | Alle |

### Bereich 1: Sich selbst kennen (#031–040)

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 031 | Was ist ein innerer Antreiber — und warum sabotiert er mich ohne dass ich es merke? | Vertiefung | Student/Lehrer |
| 032 | Welche Kommunikationsmuster wiederhole ich immer wieder — und woher kommen sie? | Vertiefung | Student/Lehrer |
| 033 | Was ist ein Glaubenssatz — und wie erkenne ich, ob er wahr ist oder nur eine alte Geschichte? | Vertiefung | Alle |
| 034 | Was ist Projektion — und wie erkenne ich, wenn ich bei anderen kritisiere was ich selbst nicht akzeptiere? | Vertiefung | Student/Lehrer |
| 035 | Was ist Scham — und warum ist sie anders als Schuld? | Vertiefung | Alle |
| 036 | Wie erkenne ich manipulative Kommunikation — bevor ich darauf reinfalle? | Vertiefung | Alle |
| 037 | Was ist eine persönliche Grenze — und warum ist "Nein" kein Angriff? | Einstieg | Alle |
| 038 | Wie entscheide ich, welche meiner Werte wirklich meine eigenen sind — und welche mir aufgezwungen wurden? | Vertiefung | Student/Lehrer |
| 039 | Was passiert kommunikativ wenn ich unter Stress stehe — und wie verändere ich das? | Vertiefung | Alle |
| 040 | Warum rechtfertige ich mich so oft — und was steckt wirklich dahinter? | Einstieg | Alle |

### Bereich 2: Digitale Welt verstehen (#041–050)

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 041 | Was ist ein Deepfake — und wie erkenne ich eines? | Einstieg | Alle |
| 042 | Wie entsteht Desinformation — und warum verbreitet sie sich schneller als Fakten? | Vertiefung | Alle |
| 043 | Was sind Dark Patterns — und welche benutzen die Apps auf meinem Handy gerade? | Vertiefung | Schüler/Student |
| 044 | Was bedeutet Datenschutz konkret — was darf eine App wirklich über mich speichern? | Einstieg | Alle |
| 045 | Was ist KI-Ethik — und warum ist das kein Luxusproblem? | Vertiefung | Student/Lehrer |
| 046 | Was ist meine digitale Identität — und wer hat Zugriff darauf? | Einstieg | Alle |
| 047 | Wie viel Macht haben Plattformen wie Google und Meta wirklich — und warum ist das politisch relevant? | Vertiefung | Student/Lehrer |
| 048 | Was ist ein KI-Bias — und warum diskriminieren Algorithmen ohne böse Absicht? | Vertiefung | Student/Lehrer |
| 049 | Warum stimme ich AGBs zu, die ich nie gelesen habe — und was gebe ich damit auf? | Einstieg | Alle |
| 050 | Was passiert mit meinen Daten wenn eine App pleite geht oder übernommen wird? | Vertiefung | Alle |

### Bereich 3: Werkzeuge nutzen (#051–060)

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 051 | Was kann ChatGPT — und was kann es definitiv nicht? | Einstieg | Alle |
| 052 | Wie baue ich einen automatisierten Workflow mit n8n — Schritt für Schritt? | Vertiefung | Student/Lehrer |
| 053 | Wie organisiere ich Dateien so, dass eine KI damit arbeiten kann? | Einstieg | Alle |
| 054 | Was ist der Unterschied zwischen einem KI-Tool und einer KI-Automatisierung? | Einstieg | Student/Lehrer |
| 055 | Was sind die Grenzen von No-Code — und wann muss ich echten Code schreiben? | Vertiefung | Student/Lehrer |
| 056 | Wie erkenne ich, ob ein KI-Tool meine Daten für Training verwendet? | Vertiefung | Alle |
| 057 | Was ist ethisches Bauen mit KI — und welche Fragen muss ich mir stellen bevor ich eine App veröffentliche? | Experte | Student/Lehrer |
| 058 | Wie nutze ich KI um Recherche zu beschleunigen — ohne die Kontrolle über das Ergebnis zu verlieren? | Vertiefung | Schüler/Student |
| 059 | Was ist ein KI-Agent — und wann macht es Sinn, einen einzusetzen? | Experte | Student/Lehrer |
| 060 | Wie baue ich ein System das mir täglich Aufgaben abnimmt — ohne Programmierkenntnisse? | Vertiefung | Alle |

### Bereich 1: Sich selbst kennen (#061–070)

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 061 | Was ist das Drama-Dreieck nach Karpman — und in welcher Rolle befinde ich mich gerade? | Vertiefung | Alle |
| 062 | Was ist der Unterschied zwischen dem freien und dem angepassten Kindheits-Ich? | Vertiefung | Student/Lehrer |
| 063 | Was sind innere Antreiber nach Kahler — und welcher sabotiert mich am häufigsten ohne dass ich es merke? | Vertiefung | Alle |
| 064 | Was ist die Lebensgrundposition nach TA — und warum beeinflusst sie jede meiner Entscheidungen? | Experte | Student/Lehrer |
| 065 | Wie erkenne ich ein psychologisches Spiel nach Eric Berne — bevor es eskaliert? | Experte | Student/Lehrer |
| 066 | Was ist der Unterschied zwischen Empathie und Sympathie — und warum ist das im Alltag entscheidend? | Einstieg | Alle |
| 067 | Was ist Habit 1 (Proaktivität) nach Covey — und wie übt man es konkret, nicht nur als Konzept? | Einstieg | Alle |
| 068 | Was ist Habit 2 (Mit dem Ende beginnen) — und wie wende ich es auf meine eigene Lebensplanung an? | Vertiefung | Alle |
| 069 | Was ist ein Stressor — und warum reagieren Menschen auf denselben Auslöser so unterschiedlich? | Einstieg | Alle |
| 070 | Wie trainiere ich meinen präfrontalen Kortex konkret — ohne Meditation, ohne Aufwand? | Vertiefung | Alle |

### Bereich 2: Digitale Welt verstehen (#071–080)

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 071 | Was ist ein Smart Contract — einfach erklärt für jemanden ohne Programmierkenntnisse? | Vertiefung | Student/Lehrer |
| 072 | Was ist eine DAO (Dezentrale Autonome Organisation) — und warum könnte das Demokratie verändern? | Experte | Student/Lehrer |
| 073 | Was bedeutet digitale Souveränität auf nationaler Ebene — konkrete Beispiele aus Europa? | Vertiefung | Student/Lehrer/Förderer |
| 074 | Was ist Open Source — und warum ist es eine politische Entscheidung, nicht nur eine technische? | Vertiefung | Alle |
| 075 | Wie funktioniert ein KI-Modell intern — erklärt in einer Analogie die jeder versteht? | Einstieg | Alle |
| 076 | Was ist Surveillance Capitalism nach Shoshana Zuboff — und welche Unternehmen betreiben ihn heute? | Experte | Student/Lehrer |
| 077 | Was ist ein Dark Pattern — und welche setzen die fünf meistgenutzten Apps regelmäßig ein? | Vertiefung | Schüler/Student |
| 078 | Was ist das Recht auf digitale Vergessenheit — und wie kann ich es als Bürger nutzen? | Einstieg | Alle |
| 079 | Was ist ein digitaler Zwilling — und in welchen Branchen wird er schon eingesetzt? | Vertiefung | Student/Lehrer |
| 080 | Wie verändert KI den Arbeitsmarkt in den nächsten 10 Jahren — was bleibt, was verschwindet, was entsteht? | Vertiefung | Alle |

### Bereich 3: Werkzeuge nutzen (#081–090)

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 081 | Was ist Formbricks — und warum ist es die DSGVO-konforme Alternative zu Google Forms? | Einstieg | Student/Lehrer |
| 082 | Was ist ein SROI-Report — und wie baut man einen der Investoren mit Zahlen überzeugt? | Experte | Lehrer/Förderer |
| 083 | Was ist ein Kompetenz-Radar — und wie designt man ihn so dass er wirklich Verhalten misst? | Experte | Lehrer/Förderer |
| 084 | Wie baut man einen n8n-Workflow der Workshop-Feedback automatisch auswertet und als Report verschickt? | Vertiefung | Student/Lehrer |
| 085 | Was ist Pocketbase — und warum ist es für einen kleinen Verein die bessere Wahl als WordPress? | Einstieg | Student/Lehrer |
| 086 | Wie baut man ein DSGVO-konformes Feedback-System für Minderjährige — technisch und rechtlich? | Experte | Lehrer/Förderer |
| 087 | Was ist ein Portfolio-Ansatz zur Lernbewertung — und wie setzt man ihn digital ohne Noten um? | Vertiefung | Lehrer |
| 088 | Wie erstellt man einen zwei-seitigen Evidence Brief mit Canva der Entscheider in Behörden überzeugt? | Experte | Lehrer/Förderer |
| 089 | Was ist n8n Queue Mode — und wann braucht man ihn damit der Server nicht abstürzt? | Experte | Student/Lehrer |
| 090 | Wie baut man eine automatische 4-Wochen-Nacherhebungs-Pipeline für Workshop-Teilnehmer? | Experte | Lehrer/Förderer |

### Bereich 1: Sich selbst kennen (#091–100)

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 091 | Was ist Habit 3 (Das Wichtigste zuerst) nach Covey — und was unterscheidet ihn von einer To-Do-Liste? | Vertiefung | Alle |
| 092 | Was ist die Eisenhower-Matrix — und warum wenden sie so wenige wirklich konsequent an? | Einstieg | Alle |
| 093 | Was ist Flow-Zustand nach Csikszentmihalyi — und wie erreiche ich ihn in meinem Alltag bewusst? | Vertiefung | Student/Lehrer |
| 094 | Was ist der Unterschied zwischen intrinsischer und extrinsischer Motivation — und welche hält länger? | Einstieg | Alle |
| 095 | Was ist kognitive Dissonanz — und wie hilft mir das Konzept dabei, meine eigenen Widersprüche zu erkennen? | Vertiefung | Student/Lehrer |
| 096 | Wie manifestiert sich das Drama-Dreieck im digitalen Raum — auf Twitter, Instagram und in Kommentarsektionen? | Vertiefung | Schüler/Student |
| 097 | Was bedeutet Win-Win denken (Habit 4) — und wann ist ein Kompromiss die falsche Lösung? | Vertiefung | Alle |
| 098 | Was ist "Erst verstehen, dann verstanden werden" (Habit 5) — und welche Technik macht den größten Unterschied? | Einstieg | Alle |
| 099 | Was sind kognitive Verzerrungen (Biases) — und welche drei begegnen mir täglich ohne dass ich es merke? | Vertiefung | Alle |
| 100 | Wie funktioniert emotionale Regulation neurobiologisch — in einer Erklärung die jeder in 5 Minuten versteht? | Einstieg | Alle |

### Bereich 2: Digitale Welt verstehen (#101–110)

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 101 | Was ist ESG (Environmental, Social, Governance) — und warum müssen Jugendliche das Konzept kennen? | Vertiefung | Student/Lehrer |
| 102 | Was ist Greenwashing — und wie erkenne ich ob ein Unternehmen Nachhaltigkeit wirklich meint? | Einstieg | Alle |
| 103 | Was ist Quantencomputing — und warum müssen wir unsere digitale Verschlüsselung schon heute überdenken? | Experte | Student/Lehrer |
| 104 | Was ist das Gaia-X Projekt — und warum ist digitale Souveränität in Europa eine Überlebensfrage? | Experte | Student/Lehrer/Förderer |
| 105 | Was sind Lobbyismus und Agenda-Setting — und wie funktionieren sie im digitalen Zeitalter konkret? | Vertiefung | Student/Lehrer |
| 106 | Was ist Big Data — und warum können aus harmlosen Einzeldaten gefährliche Profile entstehen? | Vertiefung | Alle |
| 107 | Was ist KI-generierte Propaganda — und welche drei Erkennungsmerkmale helfen mir heute? | Vertiefung | Alle |
| 108 | Was bedeutet "digitale Spaltung" (Digital Divide) — und welche gesellschaftlichen Folgen hat sie für Berlin? | Einstieg | Alle |
| 109 | Was ist Attention Economy — wer profitiert davon, und was kostet es mich konkret? | Einstieg | Alle |
| 110 | Wie funktioniert Wahlbeeinflussung durch Social Media — und welche Mechanismen wurden belegt? | Experte | Student/Lehrer |

### Bereich 3: Werkzeuge nutzen (#111–120)

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 111 | Was ist Traefik — und warum ist es für Docker-Deployments besser als Nginx? | Vertiefung | Student |
| 112 | Wie setzt man DSGVO-konforme E-Mail-Automatisierung mit n8n und einem EU-SMTP-Dienst auf? | Vertiefung | Student/Lehrer |
| 113 | Was ist SSH-Key-Authentifizierung — und wie richtet man sie sicher ein ohne den Server zu sperren? | Einstieg | Student |
| 114 | Was ist Docker Compose — und wie unterscheidet es sich von einzelnen Docker run-Befehlen? | Einstieg | Student |
| 115 | Wie baut man ein Uptime-Monitoring mit n8n das mich per E-Mail alarmiert wenn die Website down geht? | Einstieg | Student/Lehrer |
| 116 | Was ist ein VPS — und welche Schritte sind nötig um ihn sicher für eine Vereinswebsite einzurichten? | Einstieg | Alle |
| 117 | Wie schützt man eine Website mit Cloudflare — welche Einstellungen sind Pflicht, welche optional? | Vertiefung | Student/Lehrer |
| 118 | Was ist Let's Encrypt — und wie automatisiert man HTTPS-Zertifikate mit Traefik ohne manuellen Aufwand? | Vertiefung | Student |
| 119 | Wie baut man ein automatisiertes Backup-System für Pocketbase-Daten das täglich läuft? | Vertiefung | Student/Lehrer |
| 120 | Was ist Rate Limiting — und wie verhindert es dass ein Server bei vielen gleichzeitigen Anfragen abstürzt? | Vertiefung | Student |

### Bereich 1: Sich selbst kennen (#121–130)

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 121 | Was ist Selbstwirksamkeit nach Bandura — und wie baut man sie systematisch auf? | Vertiefung | Alle |
| 122 | Was ist der Unterschied zwischen Selbstbild und Fremdbild — und warum klaffen sie so oft auseinander? | Einstieg | Alle |
| 123 | Was ist aktives Zuhören — und welche drei Techniken machen den größten Unterschied in schwierigen Gesprächen? | Einstieg | Alle |
| 124 | Was bedeutet Synergien schaffen (Habit 6) — und wie nutzt man unterschiedliche Stärken im Team? | Vertiefung | Student/Lehrer |
| 125 | Was bedeutet "Die Säge schärfen" (Habit 7) — und welche vier Bereiche meint Covey damit? | Einstieg | Alle |
| 126 | Was ist Resilienz — und was unterscheidet resiliente Menschen konkret von anderen in derselben Situation? | Vertiefung | Alle |
| 127 | Was ist der Unterschied zwischen Reaktivität und Proaktivität in digitalen Krisenzeiten? | Einstieg | Alle |
| 128 | Was sind psychologische Grenzen — und wie setzt man sie ohne Beziehungen zu beschädigen? | Einstieg | Alle |
| 129 | Was ist der Pygmalion-Effekt — und warum ist er für Lehrkräfte und Mentoren so wichtig? | Vertiefung | Lehrer |
| 130 | Was ist Growth Mindset nach Carol Dweck — und wie unterscheidet es sich vom Fixed Mindset in der Praxis? | Einstieg | Alle |

### Bereich 2: Digitale Welt verstehen (#131–140)

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 131 | Was ist das Metaverse — und welche Risiken und Chancen birgt es für Bildung und soziale Teilhabe? | Vertiefung | Student/Lehrer |
| 132 | Was ist Blockchain jenseits von Bitcoin — wo wird es sinnvoll eingesetzt und wo nicht? | Vertiefung | Student/Lehrer |
| 133 | Was bedeutet "Post-Privacy" — und warum sagen manche Datenschutz sei in der digitalen Gesellschaft tot? | Experte | Student/Lehrer |
| 134 | Was ist ein Algorithmic Audit — und warum sollten Unternehmen und Behörden regelmäßig welche durchführen? | Experte | Lehrer/Förderer |
| 135 | Was ist der EU AI Act — und was bedeutet er konkret für Menschen die mit KI arbeiten oder sie entwickeln? | Experte | Student/Lehrer/Förderer |
| 136 | Was sind Plattform-Monopole — und warum ist das Dominanz von Google, Meta und Amazon ein demokratisches Problem? | Vertiefung | Student/Lehrer |
| 137 | Was ist Deepfake-Erkennung — welche Tools gibt es heute und wie funktionieren sie? | Vertiefung | Alle |
| 138 | Was bedeutet "Datenhoheit" — und wie kann ein Einzelner seine digitalen Daten zurückgewinnen? | Vertiefung | Alle |
| 139 | Was ist Social Scoring — wo existiert es bereits, und was würde es für Deutschland bedeuten? | Experte | Student/Lehrer |
| 140 | Was ist KI-Bias konkret — drei reale Beispiele wo Algorithmen Menschen diskriminiert haben? | Vertiefung | Alle |

### Bereich 3: Werkzeuge nutzen (#141–150)

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 141 | Was ist ein Headless CMS — und wann ist es besser als WordPress für eine Vereinswebsite? | Vertiefung | Student |
| 142 | Wie baut man einen Chatbot auf der Vereinswebsite der häufige Fragen beantwortet — ohne eine Zeile Code? | Einstieg | Student/Lehrer |
| 143 | Was ist WCAG-Barrierefreiheit — und warum ist sie für öffentliche Webseiten rechtlich relevant? | Vertiefung | Student/Lehrer |
| 144 | Wie erstellt man eine mehrsprachige Website (DE/EN) mit minimalem Aufwand und ohne Qualitätsverlust? | Vertiefung | Student/Lehrer |
| 145 | Was sind Core Web Vitals — und warum beeinflussen sie SEO und damit die Reichweite eines Vereins? | Einstieg | Student/Lehrer |
| 146 | Wie baut man einen einfachen Mitgliederbereich mit Pocketbase — welche Felder braucht man mindestens? | Vertiefung | Student/Lehrer |
| 147 | Was ist ein einfacher KI-Agent — und wie kann man einen für die Vereinsarbeit (Zusammenfassungen, E-Mails) bauen? | Vertiefung | Student/Lehrer |
| 148 | Wie automatisiert man Social-Media-Posts mit n8n und Buffer damit der Verein auch ohne täglichen Aufwand sichtbar bleibt? | Einstieg | Student/Lehrer |
| 149 | Was ist semantisches HTML — und warum ist es für Barrierefreiheit und SEO wichtiger als hübsches CSS? | Einstieg | Student |
| 150 | Wie testet man eine Website auf die häufigsten Sicherheitslücken — kostenlose Tools und erste Schritte? | Vertiefung | Student |

### Bereich 1: Sich selbst kennen (#151–160)

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 151 | Was sind Traumata — und wie beeinflussen frühe Prägungen meine heutigen Entscheidungen ohne dass ich es merke? | Experte | Student/Lehrer |
| 152 | Was ist der Unterschied zwischen Perfektionismus und dem Streben nach Exzellenz — und welcher sabotiert mich? | Vertiefung | Alle |
| 153 | Was ist Konfliktlösung nach dem Harvard-Modell — und was unterscheidet es von Kompromiss? | Vertiefung | Alle |
| 154 | Was ist der Unterschied zwischen Führen und Managen — und welches braucht der Verein in welcher Phase? | Vertiefung | Lehrer/Förderer |
| 155 | Was ist Stoizismus praktisch — welche drei Prinzipien sind sofort im Alltag anwendbar? | Einstieg | Alle |
| 156 | Was ist Dopamin-Fasten — und was sagt die Wissenschaft wirklich dazu? | Einstieg | Alle |
| 157 | Was ist authentisches Netzwerken — und warum scheitern die meisten beim ersten Versuch? | Einstieg | Student/Lehrer |
| 158 | Was ist Scham vs. Schuld nach Brené Brown — und warum ist dieser Unterschied für Bildungsarbeit entscheidend? | Vertiefung | Lehrer |
| 159 | Was ist Selbstmitgefühl (Self-Compassion) nach Kristin Neff — und warum ist es keine Selbstgefälligkeit? | Vertiefung | Alle |
| 160 | Wie lernt man effektiv — was sagt die Neurowissenschaft über Spaced Repetition und Active Recall? | Vertiefung | Alle |

### Bereich 2: Digitale Welt verstehen (#161–170)

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 161 | Was ist der Unterschied zwischen Social Media und echten Nachrichtenquellen — wie erkenne ich journalistische Qualität? | Einstieg | Alle |
| 162 | Was ist Netzpolitik — und welche drei Entscheidungen der deutschen Politik beeinflussen mein digitales Leben heute? | Vertiefung | Student/Lehrer |
| 163 | Was ist Datensparsamkeit — und welche drei konkreten Maßnahmen kann jeder sofort umsetzen? | Einstieg | Alle |
| 164 | Was ist ein digitales Testament — und warum sollte jeder Erwachsene eines haben? | Einstieg | Alle |
| 165 | Was ist E-Government in Deutschland — und warum hinkt Deutschland im EU-Vergleich so stark hinterher? | Vertiefung | Student/Lehrer/Förderer |
| 166 | Was ist Cybermobbing — wie entsteht es, wie erkennt man es frühzeitig, und was kann man tun? | Einstieg | Schüler/Lehrer |
| 167 | Was ist Screen Time Management — was sagt die Forschung und was funktioniert wirklich? | Einstieg | Alle |
| 168 | Was ist Medienrecht im Alltag — was darf ich posten, was ist strafbar, was ist eine Urheberrechtsverletzung? | Vertiefung | Alle |
| 169 | Was ist Creative Commons — und wie nutze ich lizenzfreie Bilder, Musik und Texte legal? | Einstieg | Alle |
| 170 | Was ist digitale Barrierefreiheit — und warum ist sie kein Nice-to-have sondern ein Menschenrecht? | Vertiefung | Lehrer/Förderer |

### Bereich 3: Werkzeuge nutzen (#171–180)

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 171 | Wie nutzt man Canva professionell für Vereinsmaterialien — Poster, Leitfäden, Social-Media-Posts? | Einstieg | Alle |
| 172 | Was sind HTML und CSS — in einer Analogie erklärt die kein Vorwissen braucht? | Einstieg | Schüler/Student |
| 173 | Was ist eine API — und wie erkläre ich sie einem 14-Jährigen in drei Sätzen? | Einstieg | Alle |
| 174 | Was ist Git und Versionskontrolle — warum benutzt jedes Tech-Team auf der Welt es? | Vertiefung | Student |
| 175 | Was ist Notion als Wissensmanagementsystem — und wie baut man eine Vereinsdatenbank in einem Tag? | Einstieg | Student/Lehrer |
| 176 | Was bietet Google Workspace kostenlos für gemeinnützige Vereine — und wie beantragt man es? | Einstieg | Lehrer/Förderer |
| 177 | Wie produziert man ein erstes Video mit OBS Studio — Setup, Aufnahme, Export in 60 Minuten? | Einstieg | Schüler/Student |
| 178 | Was kann DaVinci Resolve kostenlos — und wie schneidet man ein 3-Minuten-Video ohne Vorkenntnisse? | Einstieg | Schüler/Student |
| 179 | Was ist die 3-2-1-Backup-Regel — und wie setzt man sie für einen Verein mit minimalem Aufwand um? | Einstieg | Student/Lehrer |
| 180 | Was ist ein Podcast — und welches Equipment braucht man wirklich für professionellen Sound unter 100€? | Einstieg | Alle |

### Bereich 1: Sich selbst kennen (#181–190)

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 181 | Was ist Transaktionsanalyse im Team — wie entstehen Machtkonflikte in Gruppen und wie löst man sie? | Experte | Lehrer/Förderer |
| 182 | Was ist die SBI-Methode (Situation-Behavior-Impact) — und wie gibt man damit Feedback das wirkt? | Einstieg | Alle |
| 183 | Was ist nonverbale Kommunikation — welche Signale sende ich unbewusst in Gesprächen? | Einstieg | Alle |
| 184 | Was ist überzeugendes Sprechen in Gruppen — was macht den Unterschied zwischen gehört werden und überhört werden? | Vertiefung | Alle |
| 185 | Was ist der Unterschied zwischen Manipulation und Überzeugung — und wo ist die ethische Grenze? | Vertiefung | Alle |
| 186 | Wie definiere ich meine persönlichen Werte — und wie erkenne ich ob ich wirklich nach ihnen lebe? | Vertiefung | Alle |
| 187 | Was sind die Frühzeichen von Burnout — und welche drei Verhaltensänderungen kommen immer zuerst? | Vertiefung | Alle |
| 188 | Was ist Work-Life-Integration statt Work-Life-Balance — und warum ist der Unterschied kein Wortspiel? | Einstieg | Student/Lehrer |
| 189 | Was ist das Konzept der "Delayed Gratification" — und warum ist es der stärkste Prädiktor für langfristigen Erfolg? | Vertiefung | Alle |
| 190 | Wie führe ich das erste Gespräch mit einer Führungskraft, einem Investor oder Behördenleiter — konkret vorbereitet? | Vertiefung | Student/Lehrer |

### Bereich 2: Digitale Welt verstehen (#191–200)

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 191 | Was ist das Darknet — was ist es wirklich, was nicht, und was hat das mit mir zu tun? | Einstieg | Alle |
| 192 | Was ist Passwort-Sicherheit konkret — welche drei Regeln schützen mich sofort, und was sind Passwort-Manager? | Einstieg | Alle |
| 193 | Wie erkenne ich eine Phishing-E-Mail bevor ich darauf reinfalle — fünf Merkmale die immer zutreffen? | Einstieg | Alle |
| 194 | Was ist Zwei-Faktor-Authentifizierung — und warum ist ein Passwort allein nicht mehr ausreichend? | Einstieg | Alle |
| 195 | Was ist digitaler Identitätsdiebstahl — wie passiert er, was richtet er an, und wie schütze ich mich? | Vertiefung | Alle |
| 196 | Was sind NFTs — warum wurden sie gehypt, warum sind die meisten wertlos, und was bleibt übrig? | Vertiefung | Student/Lehrer |
| 197 | Was ist der Unterschied zwischen proprietärer KI (OpenAI) und Open-Source-KI — und warum ist das politisch? | Experte | Student/Lehrer |
| 198 | Was ist ein LLM (Large Language Model) — in einer Erklärung die auch ein 15-Jähriger versteht? | Einstieg | Alle |
| 199 | Wie funktioniert Gesichtserkennung — und in welchen deutschen Städten und Kontexten wird sie bereits eingesetzt? | Vertiefung | Alle |
| 200 | Was ist das Internet of Things (IoT) — welche Sicherheitsrisiken entstehen wenn mein Kühlschrank online ist? | Einstieg | Alle |

### Bereich 3: Werkzeuge nutzen (#201–210)
*Cluster: Technisches Grundwissen als Literacy*

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 201 | Wie funktioniert DNS — erklärt in einer Analogie die kein Vorwissen braucht? | Einstieg | Alle |
| 202 | Was passiert zwischen dem Drücken von Enter und dem Laden einer Website — Schritt für Schritt? | Einstieg | Alle |
| 203 | Was ist ein Browser wirklich — und was macht er hinter den Kulissen während eine Seite lädt? | Einstieg | Alle |
| 204 | Was ist der Unterschied zwischen HTTP und HTTPS — und warum ist das für mich als Nutzer relevant? | Einstieg | Alle |
| 205 | Was ist eine IP-Adresse — und was verrät sie über mich, meinen Standort und meinen Provider? | Einstieg | Alle |
| 206 | Was ist ein Server — erklärt ohne Jargon für jemanden der noch nie einen gesehen hat? | Einstieg | Schüler/Student |
| 207 | Was ist der Unterschied zwischen dem Internet und dem World Wide Web? | Einstieg | Alle |
| 208 | Was ist eine Datenbank — und wie speichert eine App meine Daten konkret? | Einstieg | Schüler/Student |
| 209 | Was sind Cookies technisch — und warum fragt mich jede Website danach? | Einstieg | Alle |
| 210 | Was ist eine Firewall — und was schützt sie wirklich, was nicht? | Einstieg | Alle |

### Bereich 1: Sich selbst kennen (#211–220)
*Cluster: Übergang Schule → Leben*

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 211 | Was passiert wenn ich 18 werde — welche Rechte und Pflichten bekomme ich automatisch? | Einstieg | Schüler |
| 212 | Wie funktioniert die gesetzliche Krankenversicherung — und was muss ich beim Übergang aus der Familienversicherung selbst tun? | Einstieg | Schüler/Student |
| 213 | Was ist die Sozialversicherungsnummer — woher bekomme ich sie, und wann brauche ich sie? | Einstieg | Schüler |
| 214 | Wie lese ich einen Arbeitsvertrag — auf welche fünf Punkte muss ich vor der Unterschrift achten? | Einstieg | Schüler/Student |
| 215 | Was ist BAföG — wer hat Anspruch, wie beantragt man es, und welche Fehler kosten Geld? | Einstieg | Schüler/Student |
| 216 | Wie antworte ich auf einen Behördenbescheid — Struktur, Frist, und wann lohnt sich ein Widerspruch? | Vertiefung | Schüler/Student |
| 217 | Was ist eine SCHUFA-Auskunft — und wie kann ich sie selbst kostenlos abrufen? | Einstieg | Schüler/Student |
| 218 | Wie kündige ich einen Vertrag — Fristen, Form und Fallstricke bei Abo-Fallen im Internet? | Einstieg | Alle |
| 219 | Was ist das Berufsberatungsangebot der Arbeitsagentur — und warum nutzen es so wenige Jugendliche? | Einstieg | Schüler |
| 220 | Wie funktioniert die Steuererklärung für Schüler und Studierende mit Nebenjob — in fünf Schritten? | Vertiefung | Schüler/Student |

### Bereich 2: Digitale Welt verstehen (#221–230)
*Cluster: Gaming & digitale Freizeit*

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 221 | Was sind Loot-Boxen — und warum stufen Behörden sie als Glücksspiel ein? | Einstieg | Schüler/Student |
| 222 | Wie verdienen Twitch-Streamer Geld — und was unterscheidet Twitch strukturell von YouTube? | Einstieg | Schüler/Student |
| 223 | Was ist Gaming-Sucht — und wie unterscheidet sie sich von intensivem Hobby-Gaming? | Einstieg | Alle |
| 224 | Was ist Esports als Beruf wirklich — Verdienst, Vorbereitung, Realitätscheck? | Einstieg | Schüler |
| 225 | Was sind Microtransactions — und welche psychologischen Mechaniken stecken hinter In-Game-Käufen? | Vertiefung | Schüler/Student |
| 226 | Was ist Gaming-Toxizität — wie entsteht sie, und welche Plattformdesign-Entscheidungen fördern sie? | Vertiefung | Schüler/Lehrer |
| 227 | Wie beeinflusst nächtliches Gaming den Schlaf und die Schulleistung — was sagt die Forschung konkret? | Vertiefung | Schüler/Lehrer |
| 228 | Was ist PEGI — und was sagen Altersfreigaben über Spielinhalte wirklich aus? | Einstieg | Schüler/Lehrer |
| 229 | Wie entsteht ein Videospiel — von der Idee bis zum Release in fünf Phasen erklärt? | Einstieg | Schüler/Student |
| 230 | Was ist Game Design konkret — welche Mechaniken sorgen dafür, dass ich nicht aufhören kann zu spielen? | Vertiefung | Schüler/Student |

### Bereich 3: Werkzeuge nutzen (#231–240)
*Cluster: Finanzkompetenz digital*

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 231 | Was ist BNPL (Buy Now, Pay Later — Klarna, PayPal Ratenzahlung) — und wie wird daraus eine Schuldenfalle? | Einstieg | Alle |
| 232 | Was ist ein Schufa-Score — wie wird er berechnet, und welche Handlungen verbessern oder verschlechtern ihn? | Vertiefung | Schüler/Student |
| 233 | Was ist der Unterschied zwischen Girokarte, Kreditkarte und Prepaid-Karte — und wann ist welche sinnvoll? | Einstieg | Alle |
| 234 | Wie funktioniert Mobile Payment (Apple Pay, Google Pay) technisch — und welche Daten fließen dabei? | Einstieg | Alle |
| 235 | Was sind Neobanken (N26, Revolut) — und warum ist ihr Geschäftsmodell anders als bei einer klassischen Bank? | Vertiefung | Student |
| 236 | Was ist Inflation konkret — und wie schütze ich mein Erspartes als Jugendlicher mit kleinem Budget? | Einstieg | Schüler/Student |
| 237 | Was ist Phishing im Online-Banking — fünf Erkennungsmerkmale die immer zutreffen? | Einstieg | Alle |
| 238 | Was ist ein ETF — und warum ist er für Berufseinsteiger mit wenig Geld oft besser als ein Sparkonto? | Vertiefung | Student |
| 239 | Wie erstelle ich mein erstes monatliches Budget — ein einfaches System das wirklich funktioniert? | Einstieg | Schüler/Student |
| 240 | Was ist digitales Erbe — was passiert mit meinen Bankkonten, Abos und Online-Accounts wenn ich sterbe? | Vertiefung | Alle |

### Bereich 1: Sich selbst kennen (#241–250)
*Cluster: KI im Lernkontext*

| # | Frage | Schwierigkeit | Zielgruppe |
|---|---|---|---|
| 241 | Wann ist die Nutzung von ChatGPT in der Schule Betrug — und wann ist sie eine legitime Lernmethode? | Einstieg | Schüler/Lehrer |
| 242 | Wie erkenne ich als Lehrkraft ob ein Text KI-generiert ist — und warum ist das keine Lösung für das eigentliche Problem? | Vertiefung | Lehrer |
| 243 | Wie nutze ich KI um besser zu lernen — nicht um Lernen zu umgehen? | Einstieg | Schüler/Student |
| 244 | Was ist der Unterschied zwischen KI-Recherche und echtem Wissenserwerb — wo verliere ich Kompetenz, wo gewinne ich? | Vertiefung | Alle |
| 245 | Wie entwickelt eine Lehrkraft eine KI-Nutzungsregel die Schüler produktiv statt defensiv macht? | Experte | Lehrer |
| 246 | Was ist ein KI-Tutor — in welchen Fächern kann KI wirklich erklären, in welchen scheitert sie? | Vertiefung | Schüler/Lehrer |
| 247 | Wie schreibe ich eine gute Seminararbeit mit KI-Unterstützung ohne eigene Denkleistung aufzugeben? | Vertiefung | Student/Lehrer |
| 248 | Was ist akademische Integrität im KI-Zeitalter — und wie passen Schulen ihre Regeln konkret an? | Experte | Lehrer/Förderer |
| 249 | Wie erkläre ich meinen Eltern oder Lehrern, dass ich KI verantwortungsvoll nutze? | Einstieg | Schüler |
| 250 | Was sind die Grenzen von KI in der Bildung — was kann kein Algorithmus ersetzen? | Vertiefung | Alle |

---

## Produktions-Pipeline (1 Frage → alle Kanäle)

```
Frage definiert (Status: offen)
         │
         ▼
Claude schreibt Skript (Hook/Body/CTA) → Status: skript-bereit
         │
         ▼
Heinrich reviewt: Fakten korrekt? Ton passt?
         │
         ▼
Aufnahme (solo oder im Batch: 5–7 Fragen pro Aufnahme-Tag)
         │
         ▼
Schnitt + Captions (CapCut für Shorts, DaVinci für Longform)
         │
         ▼
Opus Clip → 3–5 Shorts aus Longform
         │
         ▼
Buffer: TikTok + YouTube Shorts + Instagram Reels gleichzeitig schedulen
YouTube Longform: separates Upload
LinkedIn: Clip + manueller Textpost
         │
         ▼
Website: FAQ-Eintrag (Frage + Antwort-Text + Video-Embed) → Status: website-live
Portal: Lerneinheit (Video + Quiz + Vertiefungs-Links) → Status: portal-live
         │
         ▼
Status in PB: live ✓
```

---

## Tempo-Plan

| Phase | Zeitraum | Ziel | Kumuliert |
|---|---|---|---|
| Seed | Monat 1 | 250 Fragen definiert ✅ | 250 |
| Aufbau | Monat 2–6 | ~30 Fragen/Monat | 300 |
| Wachstum | Monat 7–12 | ~30 Fragen/Monat | 500 |
| Jahr 2 | — | ~250 Fragen/Jahr | 750 |
| Jahr 3 | — | ~250 Fragen/Jahr | 1000 |

---

## Kommerzielle Zukunft (nach Vereins-Basis)

Sobald 200+ Fragen live und die Methodik erprobt ist, entstehen kommerzielle Produkte:

- **Workshops (Schulen/VHS):** 10er-Fragen-Pakete als 90min-Workshop-Modul
- **Online-Kurs:** "50 Fragen die das Schulsystem nicht stellt" (bezahlter Kurs)
- **Lizenz:** Andere Bildungseinrichtungen lizenzieren das Fragen-System (CC BY-SA 4.0 für Verein, proprietär für kommerziell)
- **Zertifizierung:** Wer alle 333 Fragen eines Bereichs beantwortet hat → MAJER-Zertifikat

---

## Verwandte Dokumente

- [docs/tools/video-creation/vc-06-1000-fragen-produktion.md](tools/video-creation/vc-06-1000-fragen-produktion.md) — Produktions-Workflow
- [docs/tools/video-creation/vc-02-skript-methoden.md](tools/video-creation/vc-02-skript-methoden.md) — Skript-Erstellung
- [docs/tools/video-creation/vc-05-themen-planung.md](tools/video-creation/vc-05-themen-planung.md) — Themen-Strukturierung
- [docs/website-plan.md](website-plan.md) — Portal-Lernpfad-Architektur
