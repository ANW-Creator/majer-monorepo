# Logic Gate DSGVO — Automatisierter Datenschutz-Assistent

**Version:** 1.0.0
**Stand:** 2026-05-09
**Rechtsrahmen:** DSGVO, anwendbar auf MAJER Digitale Bildung & Medienkompetenzen e.V.
**Scope:** Art. 15 (Auskunft), Art. 17 (Löschung), Art. 21 Abs. 2 (Widerspruch Direktwerbung)

---

## Übergreifendes Identitätsverifikations-Gate

Gilt vor jedem der drei Artikel-Gates. Keine Datenauskunft, keine Löschung, keine Widerspruchsbearbeitung ohne erfolgreiche Verifikation.

```
METHODEN (Priorität absteigend):
  1. Eingeloggter Pocketbase-Account → person_id aus Session → verifiziert
  2. E-Mail von registrierter Adresse aus Pocketbase `vereinsmitglieder` → verifiziert
  3. Schriftliche Anfrage + Ausweiskopie (manuell) → verifiziert (bearbeiter_relation erforderlich)

ACHTUNG:
  Ausweiskopie NICHT speichern nach Verifikation.
  Nur Ergebnis loggen: identitaet_verifiziert (bool) + identitaet_methode (enum).
  Rechtsgrundlage: Art. 5 Abs. 1 lit. c DSGVO — Datensparsamkeit.

IF identitaet_verifiziert = FALSE
  → Verifikation anfordern
  → Art. 15/17: Frist beginnt erst nach Verifikation (Art. 12 Abs. 6)
  → Art. 21 Abs. 2: Marketing PRÄVENTIV pausieren bis zur Verifikation
  → Status → IDENTITAET_AUSSTEHEND
```

---

## Art. 15 — Auskunftsrecht

**Gesetzliche Frist:** 1 Monat ab Eingang (verlängerbar auf 3 Monate bei Komplexität oder hohem Anfrageaufkommen, Art. 12 Abs. 3)

```
TRIGGER: Eingehende Anfrage mit Verweis auf Art. 15 DSGVO

INPUT_REQUIRED:
  - identitaet_verifiziert: bool
  - eingang_timestamp: datetime
  - anfrage_umfang: "alle" | "spezifisch: [Kategorien]"

DECISION_TREE:

  STEP 1: Identitätsverifikation (s. Gate oben)

  STEP 2: Anfrage-Prüfung
    IF anfrage = "offensichtlich unbegründet" OR "exzessiv wiederholt" (Art. 12 Abs. 5)
      → Wahlrecht: angemessene Gebühr ODER Ablehnung mit Begründung
      → ergebnis_art = ABGELEHNT_EXZESSIV
      → STOP

  STEP 3: Frist + Verlängerung
    frist_timestamp = eingang_timestamp + 30 Tage
    IF komplexitaet = HOCH OR anfragenzahl_diesen_monat > 5
      → Verlängerungsbescheid innerhalb 30 Tage senden (Pflicht!)
      → neue_frist = eingang_timestamp + 90 Tage
      → verlaengerung_genutzt = TRUE

  STEP 4: Auskunft generieren
    Pflichtbestandteile gemäß Art. 15 Abs. 1-2:
      1. Verarbeitete Datenkategorien
      2. Verarbeitungszwecke und jeweilige Rechtsgrundlagen
      3. Empfänger oder Empfängerkategorien (inkl. Drittstaaten)
      4. Speicherdauer oder Löschkriterien (Art. 13/14 Abs. 2 lit. a)
      5. Herkunft der Daten (wenn nicht direkt von Betroffenen erhoben)
      6. Hinweis auf Rechte: Art. 16, 17, 18, 21, 77

  STEP 5: Auskunft senden + Log-Eintrag (kein Inhalt, nur Metadaten)
    → ergebnis_art = VOLLSTAENDIG_BEARBEITET

OUTPUT_FORMAT (Adult-to-Adult):
  "Ihre Auskunftsanfrage (Art. 15 DSGVO), eingegangen am [Datum], Referenz [ID].
   Zu Ihrer Person verarbeiten wir folgende Datenkategorien: [...]
   Zweck: [...] | Rechtsgrundlage: [...] | Speicherdauer: [...]
   Empfänger: [...] | Herkunft: [...]
   Ihre weiteren Rechte: Art. 16 (Berichtigung), Art. 17 (Löschung),
   Art. 18 (Einschränkung), Art. 21 (Widerspruch), Art. 77 (Beschwerde)."
```

---

## Art. 17 — Recht auf Löschung (Recht auf Vergessenwerden)

**Gesetzliche Frist:** "unverzüglich" — Praxis MAJER: 30 Tage

```
TRIGGER: Eingehende Anfrage mit Verweis auf Art. 17 DSGVO

INPUT_REQUIRED:
  - identitaet_verifiziert: bool
  - loeschgrund_angegeben: enum [a | b | c | d | e | f] gemäß Art. 17 Abs. 1
  - eingang_timestamp: datetime

DECISION_TREE:

  STEP 1: Identitätsverifikation

  STEP 2: Löschgrund validieren
    IF loeschgrund_angegeben = KEINER
      → Rückfrage: Welchen Löschgrund (Art. 17 Abs. 1 a–f) macht die Person geltend?
      → Frist pausiert bis Angabe

    Gültige Löschgründe (Art. 17 Abs. 1):
      a) Daten nicht mehr notwendig für Verarbeitungszweck
      b) Einwilligung widerrufen, keine andere Rechtsgrundlage
      c) Widerspruch Art. 21 Abs. 1, keine überwiegenden Gründe
         ODER Widerspruch Art. 21 Abs. 2 (Direktwerbung — absolut)
      d) Daten unrechtmäßig verarbeitet
      e) Löschpflicht nach EU- oder nationalem Recht
      f) Daten von Minderjährigen (unter 16) für Dienste der Informationsgesellschaft

  STEP 3: Ausnahmetatbestände prüfen (Art. 17 Abs. 3)
    ATA_A: Recht auf freie Meinungsäußerung/Information
    ATA_B: Rechtliche Aufbewahrungspflicht
           → § 257 Abs. 4 HGB: Buchungsbelege, Rechnungen — 10 Jahre
           → § 147 Abs. 3 AO: Steuerrelevante Unterlagen — 10 Jahre
           → § 147 Abs. 1 AO: Handelsbriefe — 6 Jahre
    ATA_C: Öffentliches Interesse (Gesundheitsversorgung, Archiv, Forschung)
    ATA_D: Geltendmachung/Ausübung/Verteidigung von Rechtsansprüchen

    IF kein ATA greift
      → Vollständige Löschung in allen Collections: vereinsmitglieder, beitraege, veranstaltungen
      → Dritte informieren (Art. 17 Abs. 2): alle Empfänger denen Daten übermittelt wurden
      → dritte_informiert = TRUE
      → ergebnis_art = VOLLSTAENDIG_BEARBEITET

    IF ATA greift (vollständig oder teilweise)
      → Teilweise oder vollständige Ablehnung
      → ausnahmetatbestand_art_referenz = "[§ + Gesetz + Laufzeit]"
      → Automatisches Löschdatum mitteilen (falls berechenbar)
      → ergebnis_art = TEILWEISE_BEARBEITET | ABGELEHNT_AUSNAHMETATBESTAND

  STEP 4: Bestätigung senden + Log-Eintrag
    KEIN Inhalt der Daten im Log. Nur Kategorie + Ergebnis.

OUTPUT_FORMAT (Adult-to-Adult):
  "Ihre Löschanfrage (Art. 17 DSGVO), eingegangen am [Datum], Referenz [ID].
   Gelöscht am [Datum]: [Datenkategorien ohne Inhalt].
   Nicht gelöscht: [Kategorien] — Aufbewahrungspflicht [Rechtsgrundlage], endet [Datum].
   Automatische Löschung: [Datum].
   Dritte informiert: [Ja/Nein + ggf. Kategorienangabe]."
```

---

## Art. 21 Abs. 2 — Widerspruch Direktwerbung

**Gesetzlicher Status:** Absolutes Recht. Kein Interessenabwägen (Art. 21 Abs. 2–3 DSGVO).
**Frist:** Sofortig — Verarbeitung muss unmittelbar nach Widerspruch eingestellt werden.

```
TRIGGER: Widerspruch gegen Verarbeitung zu Direktwerbungszwecken

INPUT_REQUIRED:
  - identitaet_verifiziert: bool
  - eingang_timestamp: datetime

DECISION_TREE:

  STEP 1: Identitätsverifikation
    IF nicht verifiziert
      → Marketing PRÄVENTIV pausieren (Risikominimierung bis Klärung)
      → Status: IDENTITAET_AUSSTEHEND

  STEP 2: Sofortige Einstellung (kein Ermessen, kein Aufschub)
    → Opt-out setzen in: Pocketbase `vereinsmitglieder.marketing_opt_out = true`
    → n8n: alle Workflows mit Filter `marketing_opt_out = false` prüfen
    → E-Mail-System: Person aus allen Marketing-Listen entfernen
    → Profiling für Werbezwecke einstellen (Art. 21 Abs. 2 explizit)

  ABSOLUT VERBOTEN in der Antwort-Generierung:
    - "Möchten Sie alternativ nur monatliche Newsletter erhalten?"
    - "Können wir Sie für andere Kommunikation kontaktieren?"
    - Jede Form von Umleitung auf alternative Kommunikationswege
    - Interessenabwägung (gilt ausschließlich für Art. 21 Abs. 1, nicht Abs. 2)

  STEP 3: Bestätigung senden + Log-Eintrag
    → ergebnis_art = VOLLSTAENDIG_BEARBEITET

OUTPUT_FORMAT (Adult-to-Adult):
  "Ihr Widerspruch (Art. 21 Abs. 2 DSGVO) gegen Direktwerbung ist registriert.
   Referenz: [ID]. Verarbeitung zu Werbezwecken eingestellt ab [Datum, Uhrzeit].
   Gilt für: E-Mail-Marketing, Newsletter, Profiling für Werbezwecke.
   Kein weiterer Handlungsbedarf Ihrerseits."
```

---

## Logging-Prinzip (übergreifend)

Jede Bearbeitung erzeugt einen Eintrag in `dsgvo_logs`.

**Gespeichert wird:**
- Referenz-ID, Anfrage-Art, Timestamps, Status, Ergebnis
- `person_id_hash` (SHA-256 des Pocketbase-User-ID — kein Klartext-Name, keine E-Mail)
- Identitäts-Methode (bool + enum, kein Inhalt)
- Verlängerung und Ausnahmetatbestand-Referenz (Rechtstext, keine Personendaten)

**Nicht gespeichert:**
- Name, E-Mail, Adresse der betroffenen Person
- Inhalt der Anfrage
- Inhalt der Antwort
- Konkrete Datenkategorien aus der Anfrage (nur Ergebnistyp)

**Rechtsgrundlage für Logging:** Art. 5 Abs. 2 DSGVO (Rechenschaftspflicht)
**Löschsperre:** `deleteRule = null` — Logs werden nicht gelöscht. Nachweis gegenüber Aufsichtsbehörden.

---

## Nächste Entwicklungsschritte

- [ ] n8n Workflow `dsgvo-main-router` (Eingang → Routing nach Art. 15/17/21)
- [ ] Pocketbase Collection `dsgvo_logs` deployen (Schema: `packages/db/pb_migrations/`)
- [ ] E-Mail-Templates für die drei OUTPUT_FORMATs (n8n Send-Node)
- [ ] Aufsichtsbehörden-Verzeichnis in `docs/nova/aufsichtsbehoerden.md` (für Rechtsmittel-Hinweise)
