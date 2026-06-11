"use client";

import Link from "next/link";

const COLORS = [
  { name: "Akzent", hex: "#1a3d4d", usage: "Links, Hervorhebungen, Bordüren" },
  { name: "Papier", hex: "#fdfcf8", usage: "Hintergründe", border: true },
  { name: "Tinte", hex: "#1a1a1a", usage: "Fließtext" },
  { name: "Tinte Mittel", hex: "#2c2c2c", usage: "Sekundärtext" },
  { name: "Tinte Soft", hex: "#6b6b6b", usage: "Labels, Metadaten" },
  { name: "Trennlinie", hex: "#d4d0c8", usage: "Rules, Bordüren", border: true },
];

const PERSONA_COLORS = [
  { name: "Schüler", hex: "#3b82f6", tw: "blue-500" },
  { name: "Student", hex: "#8b5cf6", tw: "violet-500" },
  { name: "Lehrer", hex: "#14b8a6", tw: "teal-500" },
  { name: "Förderer", hex: "#f59e0b", tw: "amber-500" },
];

const LOGO_VARIANTS = [
  { label: "Vollform Hell", bg: "#fdfcf8", textColor: "#1a3d4d", subColor: "#6b6b6b", ruleColor: "#d4d0c8" },
  { label: "Vollform Dunkel", bg: "#1a3d4d", textColor: "#fdfcf8", subColor: "rgba(253,252,248,0.6)", ruleColor: "rgba(253,252,248,0.25)" },
];

export default function BrandPage() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h1 className="font-display text-3xl text-[#1a1a1a]">Brand Guide</h1>
          <p className="mt-1 text-sm font-sans text-[#6b6b6b]">
            Farben, Typografie, Logo, Dokument-Standards — MAJER Digitale Bildung & Medienkompetenzen e.V.
          </p>
        </div>
        <a
          href="/brand-guide.html"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-sans text-[#1a3d4d] border border-[#1a3d4d] px-3 py-1.5 rounded hover:bg-[#1a3d4d] hover:text-white transition-colors"
        >
          Druckversion öffnen
        </a>
      </div>

      <div className="space-y-8">

        {/* Colors */}
        <section className="bg-white rounded-lg border border-[#e5e0d8]">
          <div className="px-5 py-4 border-b border-[#e5e0d8]">
            <h2 className="font-sans text-sm font-medium text-[#1a1a1a] tracking-wide uppercase">Farbsystem</h2>
          </div>
          <div className="p-5">
            <p className="text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide mb-3">Primäre Farben</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
              {COLORS.map((c) => (
                <div key={c.hex} className="border border-[#e5e0d8] rounded overflow-hidden">
                  <div
                    className="h-12"
                    style={{ background: c.hex, border: c.border ? "1px solid #d4d0c8" : undefined }}
                  />
                  <div className="p-2 bg-white">
                    <p className="text-xs font-sans font-medium text-[#1a1a1a]">{c.name}</p>
                    <p className="text-[10px] font-mono text-[#6b6b6b]">{c.hex}</p>
                    <p className="text-[10px] font-sans text-[#6b6b6b] mt-0.5 leading-tight">{c.usage}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide mb-3">Persona-Akzente — nur Portal, nie im öffentlichen Marketing</p>
            <div className="grid grid-cols-4 gap-3">
              {PERSONA_COLORS.map((c) => (
                <div key={c.hex} className="border border-[#e5e0d8] rounded overflow-hidden">
                  <div className="h-6" style={{ background: c.hex }} />
                  <div className="p-2 bg-white">
                    <p className="text-xs font-sans font-medium text-[#1a1a1a]">{c.name}</p>
                    <p className="text-[10px] font-mono text-[#6b6b6b]">{c.hex}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Typography */}
        <section className="bg-white rounded-lg border border-[#e5e0d8]">
          <div className="px-5 py-4 border-b border-[#e5e0d8]">
            <h2 className="font-sans text-sm font-medium text-[#1a1a1a] tracking-wide uppercase">Typografie</h2>
          </div>
          <div className="divide-y divide-[#e5e0d8]">
            <div className="px-5 py-4 flex gap-8 items-baseline">
              <div className="w-32 shrink-0">
                <p className="text-[10px] font-sans font-medium text-[#6b6b6b] uppercase tracking-wide">Display</p>
                <p className="text-[10px] font-sans text-[#6b6b6b] mt-0.5">Crimson Pro 500</p>
              </div>
              <p className="font-display text-2xl text-[#1a1a1a] leading-tight">
                Digitale Bildung für Berlin
              </p>
            </div>
            <div className="px-5 py-4 flex gap-8 items-baseline">
              <div className="w-32 shrink-0">
                <p className="text-[10px] font-sans font-medium text-[#6b6b6b] uppercase tracking-wide">Display Italic</p>
                <p className="text-[10px] font-sans text-[#6b6b6b] mt-0.5">Crimson Pro 400i</p>
              </div>
              <p className="font-display text-xl italic text-[#2c2c2c]">
                &ldquo;Wer Medien versteht, versteht die Welt.&rdquo;
              </p>
            </div>
            <div className="px-5 py-4 flex gap-8 items-baseline">
              <div className="w-32 shrink-0">
                <p className="text-[10px] font-sans font-medium text-[#6b6b6b] uppercase tracking-wide">Body</p>
                <p className="text-[10px] font-sans text-[#6b6b6b] mt-0.5">DM Sans 300</p>
              </div>
              <p className="text-sm font-sans font-light text-[#2c2c2c] leading-relaxed max-w-lg">
                MAJER vermittelt Jugendlichen zwischen 14 und 22 Jahren die Fähigkeiten, digitale Medien kritisch zu lesen, zu gestalten und verantwortungsvoll einzusetzen.
              </p>
            </div>
            <div className="px-5 py-4 flex gap-8 items-baseline">
              <div className="w-32 shrink-0">
                <p className="text-[10px] font-sans font-medium text-[#6b6b6b] uppercase tracking-wide">Label / Eyebrow</p>
                <p className="text-[10px] font-sans text-[#6b6b6b] mt-0.5">DM Sans 500</p>
              </div>
              <p className="text-[10px] font-sans font-medium text-[#1a3d4d] tracking-widest uppercase">
                Kursprogramm 2026 — Berlin Mitte
              </p>
            </div>
          </div>
          <div className="px-5 py-3 border-t border-[#e5e0d8] bg-[#fafaf8]">
            <p className="text-xs font-sans text-[#6b6b6b]">
              Google Fonts:{" "}
              <code className="font-mono text-[10px] bg-[#f0ede6] px-1 rounded">
                Crimson+Pro:ital,wght@0,300;0,400;0,500;0,600;1,400
              </code>{" "}
              +{" "}
              <code className="font-mono text-[10px] bg-[#f0ede6] px-1 rounded">
                DM+Sans:wght@300;400;500
              </code>
            </p>
          </div>
        </section>

        {/* Logo */}
        <section className="bg-white rounded-lg border border-[#e5e0d8]">
          <div className="px-5 py-4 border-b border-[#e5e0d8]">
            <h2 className="font-sans text-sm font-medium text-[#1a1a1a] tracking-wide uppercase">Logo</h2>
          </div>
          <div className="p-5">
            <div className="grid grid-cols-2 gap-4 mb-5">
              {LOGO_VARIANTS.map((v) => (
                <div key={v.label}>
                  <div
                    className="rounded border border-[#e5e0d8] p-8 flex flex-col items-center"
                    style={{ background: v.bg }}
                  >
                    <span
                      className="font-display font-medium text-3xl tracking-tight leading-tight"
                      style={{ color: v.textColor, letterSpacing: "-0.4px" }}
                    >
                      MAJER
                    </span>
                    <span
                      className="font-sans text-[10px] tracking-widest uppercase mt-1"
                      style={{ color: v.subColor, letterSpacing: "0.12em" }}
                    >
                      Digitale Bildung & Medienkompetenzen
                    </span>
                    <div className="w-40 h-px my-2" style={{ background: v.ruleColor }} />
                    <span
                      className="font-sans text-[9px] tracking-widest uppercase"
                      style={{ color: v.subColor, letterSpacing: "0.18em" }}
                    >
                      Berlin
                    </span>
                  </div>
                  <p className="text-center text-xs font-sans text-[#6b6b6b] mt-2">{v.label}</p>
                </div>
              ))}
            </div>

            <div className="bg-[#fafaf8] border border-[#e5e0d8] rounded p-4 text-sm font-sans text-[#2c2c2c]">
              <p className="font-medium text-[#1a1a1a] mb-1">Canva-Design</p>
              <p className="text-xs text-[#6b6b6b]">Design ID: <code className="font-mono bg-[#f0ede6] px-1 rounded">DAHKrA6cXUk</code> — Kandidat 4 (Serif + Dark Teal)</p>
              <p className="text-xs text-[#6b6b6b] mt-1">Export: SVG + PNG transparent, je Hell und Dunkel. CapCut-Template anlegen für Video-Watermark.</p>
            </div>

            <table className="w-full mt-4 text-xs font-sans">
              <thead>
                <tr className="border-b border-[#e5e0d8]">
                  <th className="text-left py-2 text-[#6b6b6b] font-medium uppercase tracking-wide text-[10px]">Variante</th>
                  <th className="text-left py-2 text-[#6b6b6b] font-medium uppercase tracking-wide text-[10px]">Format</th>
                  <th className="text-left py-2 text-[#6b6b6b] font-medium uppercase tracking-wide text-[10px]">Verwendung</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e0d8]">
                {[
                  ["Vollform", "SVG, PNG transparent", "Website-Header, Briefkopf, Präsentationen"],
                  ["Kurzform", "SVG, PNG", "Icon-Slot, Watermark, kleine Darstellungen"],
                  ["Stempel", "SVG", "Dokumente, Zertifikate, Mitgliedsausweise"],
                  ["Dunkel auf Hell", "SVG, PNG", "Standard — alle Druckdokumente"],
                  ["Hell auf Dunkel", "SVG, PNG", "Video-Outro, dunkle Präsentationsfolien"],
                ].map(([v, f, u]) => (
                  <tr key={v}>
                    <td className="py-2 font-medium text-[#1a1a1a]">{v}</td>
                    <td className="py-2 text-[#6b6b6b]">{f}</td>
                    <td className="py-2 text-[#6b6b6b]">{u}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Document Standards + Signature */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <section className="bg-white rounded-lg border border-[#e5e0d8]">
            <div className="px-5 py-4 border-b border-[#e5e0d8]">
              <h2 className="font-sans text-sm font-medium text-[#1a1a1a] tracking-wide uppercase">Dokument-Standards</h2>
            </div>
            <div className="p-5 space-y-2">
              {[
                ["Padding (Print)", "26mm T/B · 28mm L/R"],
                ["Max-Breite (Screen)", "720px"],
                ["Fließtext", "12–12.5px Print · 14–16px Screen"],
                ["Zeilenabstand", "1.65–1.75"],
                ["Header-Linie", "0.5px #d4d0c8"],
                ["Footer", "Kontakt links, rechtl. rechts italic"],
                ["Farb-Flächen", "Keine — nur Akzent-Bordüre links"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between items-start gap-3">
                  <dt className="text-xs font-sans font-medium text-[#6b6b6b] shrink-0">{label}</dt>
                  <dd className="text-xs font-sans text-[#1a1a1a] text-right">{value}</dd>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white rounded-lg border border-[#e5e0d8]">
            <div className="px-5 py-4 border-b border-[#e5e0d8]">
              <h2 className="font-sans text-sm font-medium text-[#1a1a1a] tracking-wide uppercase">E-Mail-Signatur</h2>
            </div>
            <div className="p-5">
              <div className="border border-[#e5e0d8] rounded p-3 bg-[#fafaf8] font-sans text-xs text-[#2c2c2c] leading-relaxed">
                <p className="font-medium text-[#1a1a1a]">Heinrich Majer</p>
                <p>1. Vorsitzender</p>
                <p className="mt-1">MAJER Digitale Bildung & Medienkompetenzen e.V.</p>
                <p>(in Gründung)</p>
                <p className="mt-1">vorstand@majer-bildung.de</p>
                <p>www.majer-bildung.de</p>
                <div className="border-t border-[#e5e0d8] mt-2 pt-2">
                  <p className="text-[10px] text-[#6b6b6b] italic leading-tight">
                    Diese E-Mail ist vertraulich und nur für den bezeichneten Empfänger bestimmt.
                    MAJER ist ein gemeinnütziger Verein in der Eintragungsphase am AG Berlin-Charlottenburg.
                  </p>
                </div>
              </div>
              <p className="text-[10px] font-sans text-[#6b6b6b] mt-2">
                Vollständige Vorlage: <Link href="/verein" className="text-[#1a3d4d] hover:underline">Verein-Seite</Link> oder{" "}
                <code className="font-mono bg-[#f0ede6] px-0.5 rounded">Vault/10-Verein/email-vorlagen.md</code>
              </p>
            </div>
          </section>
        </div>

        {/* Voice */}
        <section className="bg-white rounded-lg border border-[#e5e0d8]">
          <div className="px-5 py-4 border-b border-[#e5e0d8]">
            <h2 className="font-sans text-sm font-medium text-[#1a1a1a] tracking-wide uppercase">Voice & Tone</h2>
          </div>
          <div className="p-5">
            <div className="grid grid-cols-2 gap-3 mb-5">
              {[
                ["Stiftungsantrag / Briefing", "Präzise, sachlich, belegend. Jede Aussage trägt eine Funktion. Kein Füllwerk."],
                ["Video / Social Media", "Direkt, persönlich. Erste Person Singular. Kein Lehrerton. Heinrichs Stimme."],
                ["Portal / Lernpfad", "Ermutigend, schrittweise. Erste Person Plural. Kein Akademiker-Deutsch."],
                ["Presse / Externe", "Knapp, belegt, no-nonsense. Berliner Nüchternheit — sagt was es meint."],
              ].map(([title, text]) => (
                <div key={title} className="border border-[#e5e0d8] rounded p-3">
                  <p className="text-[10px] font-sans font-medium text-[#1a3d4d] uppercase tracking-wide mb-1">{title}</p>
                  <p className="text-xs font-sans text-[#2c2c2c] leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-[#e5e0d8] pt-4">
              <p className="text-[10px] font-sans font-medium text-[#6b6b6b] uppercase tracking-wide mb-2">MAJER klingt nie so</p>
              <div className="flex flex-wrap gap-2">
                {["disruptive", "next level", "game changer", "Gemeinsam schaffen wir eine bessere Welt", "empirische Befunde zeigen"].map((phrase) => (
                  <span key={phrase} className="text-xs font-sans text-red-600 bg-red-50 px-2 py-0.5 rounded line-through">
                    {phrase}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
