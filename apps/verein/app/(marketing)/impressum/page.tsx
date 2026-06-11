import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impressum — MAJER",
  description: "Impressum der MAJER Digitale Bildung & Medienkompetenz e.V. i.G.",
};

export default function Impressum() {
  return (
    <section className="max-w-3xl mx-auto px-6 pt-24 pb-20">
      <p className="font-sans text-[10px] tracking-[0.35em] text-primary uppercase mb-8">
        Rechtliches
      </p>
      <h1
        className="font-display font-light text-ink mb-10"
        style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: "1", letterSpacing: "-0.02em" }}
      >
        Impressum
      </h1>
      <div className="h-px bg-primary w-10 mb-12" style={{ opacity: 0.3 }} />

      <div className="font-sans text-[15px] text-ink leading-[1.9] space-y-10">

        <div>
          <p className="font-medium text-[11px] tracking-[0.2em] uppercase text-muted mb-3">
            Angaben gemäß §5 DDG
          </p>
          <p>MAJER Digitale Bildung &amp; Medienkompetenz e.V. i.G.</p>
          <p>Vertreten durch den Gründungsvorstand:</p>
          <p>Heinrich Majer</p>
          <p className="mt-2">Große Teich Straße 6</p>
          <p>18337 Marlow</p>
          <p>Mecklenburg-Vorpommern</p>
          <p className="mt-2 text-muted text-sm">
            Tätigkeitsschwerpunkt: Berlin
          </p>
        </div>

        <div>
          <p className="font-medium text-[11px] tracking-[0.2em] uppercase text-muted mb-3">
            Kontakt
          </p>
          <p>
            E-Mail:{" "}
            <a
              href="mailto:vorstand@majer-bildung.de"
              className="underline decoration-primary/30 hover:decoration-primary transition-colors"
            >
              vorstand@majer-bildung.de
            </a>
          </p>
        </div>

        <div>
          <p className="font-medium text-[11px] tracking-[0.2em] uppercase text-muted mb-3">
            Hinweis zur Vereinsgründung
          </p>
          <p>
            Der Verein befindet sich in Gründung (i.G.). Die Eintragung in das
            Vereinsregister Berlin ist beantragt. Eine Vereinsregisternummer
            liegt noch nicht vor und wird nach erfolgter Eintragung hier
            ergänzt.
          </p>
        </div>

        <div>
          <p className="font-medium text-[11px] tracking-[0.2em] uppercase text-muted mb-3">
            Verantwortlich für journalistisch-redaktionelle Inhalte
          </p>
          <p>
            Heinrich Majer, Große Teich Straße 6, 18337 Marlow
            <br />
            (§18 Abs. 2 Medienstaatsvertrag)
          </p>
        </div>

        <div>
          <p className="font-medium text-[11px] tracking-[0.2em] uppercase text-muted mb-3">
            Haftungsausschluss
          </p>
          <p>
            Die Inhalte dieser Website wurden mit größtmöglicher Sorgfalt
            erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der
            Inhalte übernehmen wir jedoch keine Gewähr. Als Diensteanbieter sind
            wir für eigene Inhalte verantwortlich. Für externe Verlinkungen gilt:
            zum Zeitpunkt der Verlinkung waren keine Rechtsverstöße erkennbar.
            Bei Bekanntwerden von Rechtsverletzungen werden wir entsprechende
            Links umgehend entfernen.
          </p>
        </div>

        <p className="text-xs text-muted/50 pt-4 border-t border-divider">
          Stand: Juni 2026
        </p>
      </div>
    </section>
  );
}
