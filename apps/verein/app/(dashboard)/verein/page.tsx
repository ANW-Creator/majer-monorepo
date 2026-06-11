"use client";

import { useEffect, useState } from "react";

// ── Action list ───────────────────────────────────────────────────────────────

type ActionCategory = "sofort" | "identitaet" | "recht" | "digital" | "content";

interface Action {
  id: string;
  label: string;
  detail?: string;
  category: ActionCategory;
}

const CATEGORY_META: Record<ActionCategory, { label: string; color: string }> = {
  sofort:     { label: "Sofort",      color: "text-red-700 bg-red-50 border-red-200" },
  identitaet: { label: "Identität",   color: "text-amber-700 bg-amber-50 border-amber-200" },
  recht:      { label: "Recht",       color: "text-violet-700 bg-violet-50 border-violet-200" },
  digital:    { label: "Digital",     color: "text-[#1a3d4d] bg-[#f0f7fa] border-[#b8d4df]" },
  content:    { label: "Content",     color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
};

const ACTIONS: Action[] = [
  // Sofort
  { id: "events-diese-woche",category: "sofort",     label: "Events besuchen: Jugendzentren, Bezirksamt, NGO-Netzwerk Berlin", detail: "Jugendzentrum Wedding, Paritätischer WFV, Meetup.com Berlin" },
  { id: "vereinssitz",       category: "sofort",     label: "Vereinssitz / Domizil in Berlin sichern", detail: "E-Mails raus: Impact Hub (29€/Mon), Landesjugendring, Jugendzentrum Wedding. Vorlagen in Vault/10-Verein/email-vorlagen.md" },
  { id: "vereinssitz-entscheiden", category: "sofort", label: "Vereinssitz bestätigen + im Vereinsregister eintragen lassen", detail: "Nach Rückmeldung: Adresse dem Amtsgericht Berlin-Charlottenburg mitteilen (Ergänzung zur laufenden Anmeldung)" },

  // Identität
  { id: "logo-finalisieren", category: "identitaet", label: "Logo finalisieren in Canva", detail: "Kandidat 4 (Serif + Dark Teal) — Design ID: DAHKrA6cXUk" },
  { id: "briefkopf",         category: "identitaet", label: "Briefkopf + Stempel designen", detail: "Für offizielle Schreiben an Ämter und Förderstellen" },
  { id: "vereinsfarben",     category: "identitaet", label: "Brand-Guide in Canva anlegen", detail: "#1a3d4d, Crimson Pro + DM Sans — für alle Mitglieder zugänglich" },

  // Recht & Admin
  { id: "ev-eintragung",     category: "recht",      label: "e.V.-Eintragung abwarten (Amtsgericht Berlin-Charlottenburg)", detail: "Eingereicht — Bescheid abwarten. Ohne Eintragung kein Konto, kein Förderzugang." },
  { id: "vereinskonto",      category: "recht",      label: "Vereinskonto eröffnen", detail: "Nach e.V.-Eintragung: DKB, GLS Bank oder Postbank — belegfähig für Förderanträge" },
  { id: "avv-pocketbase",    category: "recht",      label: "AVV mit Pocketbase abschließen / DSGVO prüfen", detail: "Self-hosted → eigener Verantwortungsbereich. DSGVO-Checkliste: Vault/10-Verein/dsgvo-checkliste.md" },
  { id: "avv-proton",        category: "recht",      label: "AVV mit Proton (E-Mail-Provider) unterschreiben", detail: "Proton bietet DPA/AVV — nach Kauf direkt über Account-Einstellungen" },
  { id: "ljp-erstentwurf",   category: "recht",      label: "LJP-Antrag Erstentwurf erstellen", detail: "Frist: 31.10.2026 — Entwurf bis 01.09.2026. Paritätischer WFV für Beratung kontaktieren." },

  // Digital
  { id: "voice-samples",     category: "digital",    label: "Voice-Samples in context/voice.md eintragen", detail: "2–3 rohe Textproben — WhatsApp, Notiz, Sprachmemo-Transkription. Nicht mit Claude formulieren." },
  { id: "website-test",      category: "digital",    label: "Website visuell testen: localhost:3001", detail: "Alle 7 Seiten, Persona-Modal, Navigation, Mitmachen-Formular" },
  { id: "vps-deployment",    category: "digital",    label: "VPS-Deployment: SSH → docker-compose → Traefik + Pocketbase", detail: "Hostinger VPS — nach Website-Test. Cloudflare DNS auf VPS-IP." },
  { id: "pb-collections",    category: "digital",    label: "Pocketbase Collections anlegen", detail: "tasks, content_items, agent_logs — Felder laut lib/pocketbase.ts" },
  { id: "cloudflare-dns",    category: "digital",    label: "Cloudflare DNS konfigurieren", detail: "majer-ev.de → VPS-IP. SSL über Traefik + Let's Encrypt." },

  // Content
  { id: "synthesia-account", category: "content",    label: "Synthesia Creator Account anlegen", detail: "~37 EUR/Monat — nach Kauf bestätigen" },
  { id: "elevenlabs-account",category: "content",    label: "ElevenLabs Voice Clone erstellen", detail: "~30 EUR/Monat — 30 Min Sprachmaterial aus Voice-Samples" },
  { id: "erstes-short",      category: "content",    label: "Erstes Short produzieren und veröffentlichen", detail: "W1-Format: 'Wer bist du, wenn niemand zuschaut?' — Short, 60 Sek." },
  { id: "discord-server",    category: "content",    label: "Discord Server erstellen + erste externe Mitglieder einladen", detail: "Nach ersten Events — Verbindungen kanalisieren" },
];

const STORAGE_KEY = "verein-actions-done";

function loadDone(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? new Set(JSON.parse(raw) as string[]) : new Set();
  } catch {
    return new Set();
  }
}

function saveDone(done: Set<string>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...done]));
  } catch {
    // ignore
  }
}

// ── Förder-Radar ──────────────────────────────────────────────────────────────

const FOERDER_FRISTEN = [
  { label: "Landesjugendplan Berlin", date: "2026-10-31", note: "bis 50.000 EUR/Jahr — Eintragung Voraussetzung" },
  { label: "DSEE (nach e.V.-Eintragung)", date: "2026-09-30", note: "2.500–50.000 EUR" },
  { label: "Amadeu Antonio Stiftung", date: null, note: "rollierend, 500–5.000 EUR" },
];

function daysUntil(dateStr: string): number {
  const target = new Date(dateStr);
  const now = new Date();
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

// ── Section wrapper ───────────────────────────────────────────────────────────

function Section({ title, children, count }: { title: string; children: React.ReactNode; count?: string }) {
  return (
    <div className="bg-white rounded-lg border border-[#e5e0d8]">
      <div className="px-5 py-4 border-b border-[#e5e0d8] flex items-center justify-between">
        <h2 className="font-sans text-sm font-medium text-[#1a1a1a] tracking-wide uppercase">{title}</h2>
        {count && <span className="text-xs font-sans text-[#6b6b6b]">{count}</span>}
      </div>
      <div className="px-5 py-4">{children}</div>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

interface RechercheFile { name: string; href: string }

export default function VereinPage() {
  const [done, setDone] = useState<Set<string>>(new Set());
  const [decisions, setDecisions] = useState<string>("");
  const [recherche, setRecherche] = useState<RechercheFile[]>([]);
  const [filterCat, setFilterCat] = useState<ActionCategory | "all">("all");

  useEffect(() => {
    setDone(loadDone());

    fetch("/api/context?section=decisions")
      .then((r) => r.json())
      .then((d: { content: string }) => setDecisions(d.content ?? ""));

    fetch("/api/context?section=recherche")
      .then((r) => r.json())
      .then((d: { files: RechercheFile[] }) => setRecherche(d.files ?? []));
  }, []);

  const toggle = (id: string) => {
    const next = new Set(done);
    next.has(id) ? next.delete(id) : next.add(id);
    setDone(next);
    saveDone(next);
  };

  const pendingActions = ACTIONS.filter((a) => !done.has(a.id));
  const visibleActions =
    filterCat === "all"
      ? pendingActions
      : pendingActions.filter((a) => a.category === filterCat);

  const doneCount = done.size;
  const totalCount = ACTIONS.length;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-[#1a1a1a]">Verein</h1>
        <p className="mt-1 text-sm font-sans text-[#6b6b6b]">
          MAJER Digitale Bildung & Medienkompetenzen e.V.
        </p>
      </div>

      <div className="space-y-5">

        {/* Action list */}
        <div className="bg-white rounded-lg border border-[#e5e0d8]">
          <div className="px-5 py-4 border-b border-[#e5e0d8]">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-sans text-sm font-medium text-[#1a1a1a] tracking-wide uppercase">
                Offene Aufgaben
              </h2>
              <span className="text-xs font-sans text-[#6b6b6b]">
                {doneCount}/{totalCount} erledigt
              </span>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-[#e5e0d8] rounded-full h-1 mb-3">
              <div
                className="bg-[#1a3d4d] h-1 rounded-full transition-all"
                style={{ width: `${(doneCount / totalCount) * 100}%` }}
              />
            </div>

            {/* Category filter */}
            <div className="flex gap-1.5 flex-wrap">
              <button
                onClick={() => setFilterCat("all")}
                className={`text-xs font-sans px-2.5 py-1 rounded border transition-colors ${
                  filterCat === "all"
                    ? "bg-[#1a1a1a] text-white border-[#1a1a1a]"
                    : "text-[#6b6b6b] border-[#d4d0c8] hover:border-[#1a1a1a]"
                }`}
              >
                Alle ({pendingActions.length})
              </button>
              {(Object.entries(CATEGORY_META) as [ActionCategory, typeof CATEGORY_META[ActionCategory]][]).map(([cat, meta]) => {
                const count = pendingActions.filter((a) => a.category === cat).length;
                if (count === 0) return null;
                return (
                  <button
                    key={cat}
                    onClick={() => setFilterCat(cat)}
                    className={`text-xs font-sans px-2.5 py-1 rounded border transition-colors ${
                      filterCat === cat
                        ? `${meta.color} font-medium`
                        : "text-[#6b6b6b] border-[#d4d0c8] hover:border-[#1a1a1a]"
                    }`}
                  >
                    {meta.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="divide-y divide-[#f0ede8]">
            {visibleActions.length === 0 && (
              <li className="px-5 py-10 text-center">
                <p className="text-sm font-sans text-[#6b6b6b]">
                  {filterCat === "all" ? "Alle Aufgaben erledigt." : "Keine offenen Aufgaben in dieser Kategorie."}
                </p>
              </li>
            )}
            {visibleActions.map((action) => {
              const meta = CATEGORY_META[action.category];
              return (
                <li key={action.id}>
                  <button
                    onClick={() => toggle(action.id)}
                    className="w-full px-5 py-3.5 flex items-start gap-3 hover:bg-[#fafaf8] transition-colors text-left group"
                  >
                    {/* Checkbox */}
                    <span className="shrink-0 mt-0.5 w-4 h-4 rounded border border-[#d4d0c8] group-hover:border-[#1a3d4d] transition-colors" />

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-0.5">
                        <span className={`shrink-0 text-[10px] font-sans font-medium px-1.5 py-0.5 rounded border ${meta.color}`}>
                          {meta.label}
                        </span>
                        <span className="text-sm font-sans text-[#1a1a1a]">{action.label}</span>
                      </div>
                      {action.detail && (
                        <p className="text-xs font-sans text-[#6b6b6b] leading-relaxed">{action.detail}</p>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>

          {doneCount > 0 && (
            <div className="px-5 py-3 border-t border-[#e5e0d8]">
              <button
                onClick={() => {
                  setDone(new Set());
                  saveDone(new Set());
                }}
                className="text-xs font-sans text-[#6b6b6b] hover:text-red-600 transition-colors"
              >
                Alle zurücksetzen
              </button>
              <span className="text-xs font-sans text-[#6b6b6b] ml-4">
                {doneCount} erledigt — nicht mehr sichtbar bis zurückgesetzt
              </span>
            </div>
          )}
        </div>

        {/* Förder-Radar */}
        <Section title="Förder-Radar">
          <div className="space-y-3">
            {FOERDER_FRISTEN.map((f) => {
              const days = f.date ? daysUntil(f.date) : null;
              return (
                <div key={f.label} className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-sans font-medium text-[#1a1a1a]">{f.label}</p>
                    <p className="text-xs font-sans text-[#6b6b6b]">{f.note}</p>
                  </div>
                  {days !== null ? (
                    <div className="text-right shrink-0">
                      <p className={`text-sm font-sans font-medium tabular-nums ${days < 90 ? "text-red-600" : "text-[#1a3d4d]"}`}>
                        {days} Tage
                      </p>
                      <p className="text-xs font-sans text-[#6b6b6b]">{f.date}</p>
                    </div>
                  ) : (
                    <span className="shrink-0 text-sm font-sans text-emerald-600">rollierend</span>
                  )}
                </div>
              );
            })}
          </div>
        </Section>

        {/* Entscheidungs-Log */}
        <Section title="Entscheidungs-Log">
          {decisions ? (
            <pre className="text-xs font-sans text-[#6b6b6b] whitespace-pre-wrap leading-relaxed max-h-64 overflow-y-auto">
              {decisions}
            </pre>
          ) : (
            <p className="text-sm font-sans text-[#6b6b6b]">Noch keine Einträge.</p>
          )}
        </Section>

        {/* Recherche-Bibliothek */}
        <Section title="Recherche-Bibliothek" count={recherche.length > 0 ? `${recherche.length} Dateien` : undefined}>
          {recherche.length > 0 ? (
            <ul className="space-y-1.5">
              {recherche.map((f) => (
                <li key={f.name}>
                  <a
                    href={f.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-sans text-[#1a3d4d] hover:underline"
                  >
                    {f.name.replace(".md", "").replace(/-/g, " ")}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm font-sans text-[#6b6b6b]">Keine Dateien gefunden.</p>
          )}
        </Section>

      </div>
    </div>
  );
}
