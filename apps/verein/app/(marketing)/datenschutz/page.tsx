import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datenschutz — MAJER",
  description: "Datenschutzerklärung der MAJER Digitale Bildung & Medienkompetenz e.V. i.G.",
};

export default function Datenschutz() {
  return (
    <section className="max-w-3xl mx-auto px-6 pt-24 pb-20">
      <p className="font-sans text-[10px] tracking-[0.35em] text-primary uppercase mb-8">
        Rechtliches
      </p>
      <h1
        className="font-display font-light text-ink mb-10"
        style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: "1", letterSpacing: "-0.02em" }}
      >
        Datenschutz&shy;erklärung
      </h1>
      <div className="h-px bg-primary w-10 mb-12" style={{ opacity: 0.3 }} />

      <div className="font-sans text-[15px] text-muted leading-[1.9] space-y-10">

        <div>
          <h2 className="font-medium text-[11px] tracking-[0.2em] uppercase text-ink mb-3">
            1. Verantwortlicher
          </h2>
          <p>
            MAJER Digitale Bildung &amp; Medienkompetenz e.V. i.G.
            <br />
            Vertreten durch: Heinrich Majer
            <br />
            Große Teich Straße 6, 18337 Marlow
            <br />
            E-Mail:{" "}
            <a
              href="mailto:vorstand@majer-bildung.de"
              className="underline decoration-primary/30 hover:decoration-primary text-ink transition-colors"
            >
              vorstand@majer-bildung.de
            </a>
          </p>
        </div>

        <div>
          <h2 className="font-medium text-[11px] tracking-[0.2em] uppercase text-ink mb-3">
            2. Welche Daten werden erhoben?
          </h2>
          <p>
            Diese Website erhebt selbst keine personenbezogenen Daten aktiv.
            Beim Aufruf der Seite werden durch den Hosting-Anbieter automatisch
            technische Zugriffsdaten in Server-Logfiles gespeichert: IP-Adresse
            (anonymisiert), Datum und Uhrzeit des Abrufs, aufgerufene URL,
            übertragene Datenmenge, Referrer-URL sowie verwendeter Browser und
            Betriebssystem. Diese Daten dienen ausschließlich der technischen
            Bereitstellung und Sicherheit der Website und werden nicht
            personenbezogen ausgewertet.
          </p>
          <p className="mt-3">
            Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse
            an Betrieb und Sicherheit der Website). Speicherdauer: max. 7 Tage.
          </p>
        </div>

        <div>
          <h2 className="font-medium text-[11px] tracking-[0.2em] uppercase text-ink mb-3">
            3. Hosting
          </h2>
          <p>
            Diese Website wird auf einem VPS-Server von Hostinger International
            Ltd. (Jonavos g. 60C, 44192 Kaunas, Litauen) betrieben. Hostinger
            verarbeitet technische Zugriffsdaten als Auftragsverarbeiter gemäß
            Art. 28 DSGVO. Hostinger ist in der EU ansässig; es findet kein
            Drittlandtransfer statt.
          </p>
          <p className="mt-3 text-sm text-muted/70">
            Hinweis: Ein formeller Auftragsverarbeitungsvertrag (AVV) mit
            Hostinger wird aktuell abgeschlossen.
          </p>
        </div>

        <div>
          <h2 className="font-medium text-[11px] tracking-[0.2em] uppercase text-ink mb-3">
            4. Schriftarten
          </h2>
          <p>
            Diese Website verwendet die Schriftarten Crimson Pro und DM Sans.
            Die Schriftdateien werden beim Build-Prozess lokal eingebunden und
            vom eigenen Server ausgeliefert. Es findet kein Abruf von externen
            Servern (z.B. Google Fonts CDN) statt.
          </p>
        </div>

        <div>
          <h2 className="font-medium text-[11px] tracking-[0.2em] uppercase text-ink mb-3">
            5. Cookies und lokale Speicherung
          </h2>
          <p>
            Diese Website setzt ausschließlich ein technisch notwendiges Cookie
            zur Speicherung deiner Zielgruppen-Auswahl (Persona). Dieses Cookie
            enthält keine personenbezogenen Daten, verlässt nicht deinen
            Browser und wird nicht an Dritte übertragen. Es werden keine
            Tracking- oder Marketing-Cookies eingesetzt.
          </p>
        </div>

        <div>
          <h2 className="font-medium text-[11px] tracking-[0.2em] uppercase text-ink mb-3">
            6. Kontaktaufnahme per E-Mail
          </h2>
          <p>
            Wenn du uns per E-Mail kontaktierst, werden die von dir übermittelten
            Daten (Name, E-Mail-Adresse, Nachrichteninhalt) zur Bearbeitung
            deiner Anfrage verwendet und gespeichert. Rechtsgrundlage: Art. 6
            Abs. 1 lit. b DSGVO (Vertragserfüllung / vorvertragliche Maßnahmen)
            bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse). Die Daten
            werden nicht an Dritte weitergegeben und nach Abschluss der Anfrage
            gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten bestehen.
          </p>
        </div>

        <div>
          <h2 className="font-medium text-[11px] tracking-[0.2em] uppercase text-ink mb-3">
            7. Deine Rechte
          </h2>
          <p>
            Du hast nach DSGVO folgende Rechte gegenüber dem Verantwortlichen:
          </p>
          <ul className="mt-3 space-y-1 pl-4 list-disc list-outside text-sm">
            <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
            <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
            <li>Recht auf Löschung (Art. 17 DSGVO)</li>
            <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
            <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
            <li>Widerspruchsrecht (Art. 21 DSGVO)</li>
          </ul>
          <p className="mt-3">
            Zur Ausübung dieser Rechte wende dich an:{" "}
            <a
              href="mailto:vorstand@majer-bildung.de"
              className="underline decoration-primary/30 hover:decoration-primary text-ink transition-colors"
            >
              vorstand@majer-bildung.de
            </a>
          </p>
          <p className="mt-3">
            Beschwerderecht: Du kannst dich jederzeit an die zuständige
            Datenschutzaufsichtsbehörde wenden. Zuständig sind:
            LfDI Mecklenburg-Vorpommern (für den Sitz des Vereins) und BlnBDI
            Berlin (für den Tätigkeitsschwerpunkt).
          </p>
        </div>

        <p className="text-xs text-muted/50 pt-4 border-t border-divider">
          Stand: Juni 2026 · Diese Datenschutzerklärung wird bei Änderungen der
          technischen Infrastruktur oder gesetzlichen Anforderungen aktualisiert.
        </p>
      </div>
    </section>
  );
}
