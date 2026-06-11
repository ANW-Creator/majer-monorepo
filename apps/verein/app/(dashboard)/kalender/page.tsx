"use client";

import { useState } from "react";

// ── Types ─────────────────────────────────────────────────────────────────────

type EntryCategory =
  | "foerderfrist"
  | "event"
  | "kontakt"
  | "pflicht"
  | "recurring";

interface CalendarEntry {
  id: string;
  date: string | null; // ISO date or null for recurring
  recurrence?: string;
  title: string;
  detail?: string;
  url?: string;
  urlLabel?: string;
  category: EntryCategory;
  past?: boolean;
}

interface Contact {
  name: string;
  role: string;
  org: string;
  party?: string;
  address?: string;
  email?: string;
  url?: string;
  why: string;
  priority: "hoch" | "mittel";
}

// ── Data ──────────────────────────────────────────────────────────────────────

const CATEGORY_META: Record<EntryCategory, { label: string; color: string; dot: string }> = {
  foerderfrist: { label: "Förderfrist",  color: "text-red-700 bg-red-50 border-red-200",          dot: "bg-red-400" },
  event:        { label: "Event",        color: "text-[#1a3d4d] bg-[#f0f7fa] border-[#b8d4df]",   dot: "bg-[#1a3d4d]" },
  kontakt:      { label: "Kontakt",      color: "text-violet-700 bg-violet-50 border-violet-200", dot: "bg-violet-400" },
  pflicht:      { label: "Pflicht",      color: "text-amber-700 bg-amber-50 border-amber-200",    dot: "bg-amber-400" },
  recurring:    { label: "Wiederkehrend",color: "text-emerald-700 bg-emerald-50 border-emerald-200", dot: "bg-emerald-400" },
};

const ENTRIES: CalendarEntry[] = [
  // June 2026
  {
    id: "jugend-hackt",
    date: "2026-06-19",
    title: "Jugend hackt Berlin — Hackathon",
    detail: "Fr–So, 14:00 Uhr. Jugendliche 12–18 Jahre, programmieren für gesellschaftliche Wirkung. Ideal um MAJER vorzustellen und erste Kontakte zur OKF-Community zu knüpfen.",
    url: "https://jugendhackt.org",
    urlLabel: "jugendhackt.org",
    category: "event",
  },

  // Recurring events
  {
    id: "ok-lab-berlin",
    date: null,
    recurrence: "Jeden 2. Montag im Monat, Wikibär, Köpenicker Str. 45",
    title: "OK Lab Berlin — Code for Germany",
    detail: "Open Data & Civic Tech Community. ~30 aktive Mitglieder. Ideal für Netzwerk zu FragDenStaat, OKF, AlgorithmWatch.",
    url: "https://codefor.de/berlin/",
    urlLabel: "codefor.de/berlin",
    category: "recurring",
  },
  {
    id: "n8n-meetup-berlin",
    date: null,
    recurrence: "Unregelmäßig — Meetup.com Gruppe verfolgen",
    title: "Next-Level Automations with n8n & AI — Berlin",
    detail: "Berliner Meetup-Gruppe für n8n, AI Agents, Workflow Automation. Events bekanntgegeben über Meetup.com.",
    url: "https://www.meetup.com/next-level-automations-with-n8n-ai-in-berlin/",
    urlLabel: "Meetup-Gruppe beitreten",
    category: "recurring",
  },
  {
    id: "abgeordnetenhaus-bildung",
    date: null,
    recurrence: "Alle 2–4 Wochen, Do/Mi, Abgeordnetenhaus Berlin",
    title: "Ausschuss Bildung, Jugend & Familie — öffentliche Sitzungen",
    detail: "Öffentlich zugänglich. Besuchen um Mitglieder persönlich anzusprechen. Nächste Sitzungstermine auf parlament-berlin.de.",
    url: "https://www.parlament-berlin.de/Ausschuesse/19-ausschuss-fur-bildung-jugend-und-familie",
    urlLabel: "Sitzungskalender",
    category: "recurring",
  },

  // Förderfristen
  {
    id: "dsee-frist",
    date: "2026-09-30",
    title: "DSEE Förderantrag — Frist",
    detail: "Deutsche Stiftung für Engagement und Ehrenamt. 2.500–50.000 EUR. Erst nach e.V.-Eintragung möglich.",
    url: "https://www.deutsche-stiftung-engagement-und-ehrenamt.de",
    urlLabel: "dsee.de",
    category: "foerderfrist",
  },
  {
    id: "ljp-entwurf",
    date: "2026-09-01",
    title: "LJP-Antrag — Erstentwurf intern fertig",
    detail: "Selbstgesetzter Entwurfstermin. Einreichung bis 31.10.2026. Paritätischer WFV für Beratung kontaktieren.",
    category: "pflicht",
  },
  {
    id: "ljp-frist",
    date: "2026-10-31",
    title: "Landesjugendplan Berlin — Einreichung",
    detail: "Frist: 31.10.2026. Bis 50.000 EUR/Jahr. e.V.-Eintragung + Vereinskonto Voraussetzung. Kontakt: Bezirksamt & Paritätischer Wohlfahrtsverband.",
    url: "https://www.berlin.de/sen/bjf/service/ausschreibungen/",
    urlLabel: "SenBJF Ausschreibungen",
    category: "foerderfrist",
  },
  {
    id: "amadeu-antonio",
    date: null,
    recurrence: "Rollierend — keine Frist, jederzeit einreichen",
    title: "Amadeu Antonio Stiftung — Förderantrag",
    detail: "500–5.000 EUR. Projekte gegen Rassismus und für demokratische Bildung. Kein fixer Stichtag.",
    url: "https://www.amadeu-antonio-stiftung.de/foerderung/",
    urlLabel: "Förderinfos",
    category: "foerderfrist",
  },

  // Past events (for reference)
  {
    id: "automation-summit",
    date: "2026-03-24",
    title: "Berlin Automation Summit",
    detail: "Make, Zapier, n8n — war kostenlos. Nächste Ausgabe beobachten.",
    url: "https://www.createwith.com/tool/n8n/events/berlin",
    urlLabel: "createwith.com Berlin",
    category: "event",
    past: true,
  },
  {
    id: "n8n-claude-meetup",
    date: "2026-05-14",
    title: "Automate Everything: n8n + Claude Ecosystem",
    detail: "War Berlin, 18 Uhr. Gruppe beobachten für Folgeveranstaltungen.",
    url: "https://www.meetup.com/automate-everything-n8n-ai-agents/",
    urlLabel: "Meetup-Gruppe",
    category: "event",
    past: true,
  },
];

const CONTACTS: Contact[] = [
  // Vereinssitz / Domizil
  {
    name: "Impact Hub Berlin",
    role: "Adressregistrierung + Coworking",
    org: "Impact Hub Berlin",
    address: "Am Sudhaus, CRCLR House, Berlin-Neukölln",
    email: "community.berlin@impacthub.net",
    url: "https://berlin.impacthub.net/entrepreneurs/become-a-member/",
    why: "29€/Monat für Adressregistrierung + Postservice. Explizit für Social Entrepreneurs & NGOs. Sofort verfügbar — E-Mail-Vorlage A in Vault/10-Verein/email-vorlagen.md senden.",
    priority: "hoch",
  },
  {
    name: "Landesjugendring Berlin",
    role: "Dachverband, Mitgliedschaft möglich",
    org: "Landesjugendring Berlin e.V.",
    address: "Obentrautstr. 57, 10963 Berlin",
    email: "info@ljrberlin.de",
    url: "https://ljrberlin.de",
    why: "Mitgliedschaft kostenlos oder sehr günstig. Potentiell Adresse + Räume. E-Mail-Vorlage B senden. Anruf: (030) 81886100.",
    priority: "hoch",
  },
  {
    name: "Jugendamt Mitte / Jugendzentren Wedding",
    role: "Bezirkliche Jugendarbeit — Domizil-Anfrage",
    org: "Bezirksamt Berlin-Mitte",
    address: "Julateg Wedding: Lynarstr. 14, 13353 Berlin",
    email: "Familienservicebuero@ba-mitte.berlin.de",
    url: "https://www.berlin.de/ba-mitte/",
    why: "Jugendzentren können Domizil für Bildungsvereine kostenfrei anbieten. Persönlich hingehen ist effektiver als E-Mail. Vorlage C in email-vorlagen.md.",
    priority: "hoch",
  },
  {
    name: "Paritätischer Wohlfahrtsverband Berlin",
    role: "Wohlfahrtsverband — Mitgliedschaft",
    org: "Paritätischer WFV Berlin e.V.",
    address: "Brandenburgische Str. 80, 10713 Berlin",
    url: "https://www.paritaet-berlin.de/mitglieder/mitglied-werden",
    why: "800+ Mitgliedsorganisationen. Beiträge einkommensabhängig — für Verein ohne Einnahmen minimal. LJP-Antrag stärkt sich durch Paritätischen als Dachverband. Vorlage D.",
    priority: "mittel",
  },

  // Abgeordnetenhaus — Bildung
  {
    name: "Klara Schedlich",
    role: "MdA, Ausschuss Bildung, Jugend & Familie",
    org: "Abgeordnetenhaus Berlin",
    party: "Grüne",
    url: "https://www.abgeordnetenwatch.de/berlin/19/ausschuesse/ausschuss-fuer-bildung-jugend-und-familie",
    why: "Grüne Bildungspolitikerin, vermutlich offen für Medienkompetenzen-Projekte. Direktkontakt über Abgeordnetenwatch.",
    priority: "hoch",
  },
  {
    name: "Marianne Burkert-Eulitz",
    role: "MdA, Ausschuss Bildung, Jugend & Familie",
    org: "Abgeordnetenhaus Berlin",
    party: "Grüne",
    url: "https://www.abgeordnetenwatch.de/berlin/19/ausschuesse/ausschuss-fuer-bildung-jugend-und-familie",
    why: "Erfahrene Bildungspolitikerin der Grünen. Für Kooperationsanfragen und Förderhinweise.",
    priority: "hoch",
  },
  {
    name: "Stefan Ziller",
    role: "MdA, Ausschuss Digitalisierung & Datenschutz",
    org: "Abgeordnetenhaus Berlin",
    party: "Grüne",
    url: "https://www.abgeordnetenwatch.de/berlin/19/ausschuesse/ausschuss-fuer-digitalisierung-und-datenschutz",
    why: "Digitalisierungsexperte, Grüne. Relevant für Medienkompetenzen + DSGVO-Aspekte von MAJER.",
    priority: "hoch",
  },
  {
    name: "Franziska Brychcy",
    role: "MdA, Ausschuss Bildung, Jugend & Familie",
    org: "Abgeordnetenhaus Berlin",
    party: "Linke",
    url: "https://www.abgeordnetenwatch.de/berlin/19/ausschuesse/ausschuss-fuer-bildung-jugend-und-familie",
    why: "Linke Bildungspolitikerin. Offen für soziale Bildungsprojekte in Wedding/Mitte.",
    priority: "mittel",
  },
  {
    name: "Marcel Hopp",
    role: "MdA, Ausschuss Bildung, Jugend & Familie",
    org: "Abgeordnetenhaus Berlin",
    party: "SPD",
    url: "https://www.abgeordnetenwatch.de/berlin/19/ausschuesse/ausschuss-fuer-bildung-jugend-und-familie",
    why: "SPD-Bildungspolitiker. Relevant für Partnerschaft mit Schulen und Jugendeinrichtungen.",
    priority: "mittel",
  },

  // Organizations
  {
    name: "mediale pfade",
    role: "Verein für Medienbildung",
    org: "mediale pfade e.V.",
    address: "Oranienstraße 19a, 10999 Berlin-Kreuzberg",
    url: "https://www.medialepfade.org/jobs-bei-mediale-pfade/",
    why: "Direkter Überschneidungsbereich: politische Bildung mit digitalen Medien, Medienkompetenz. Kooperation, Praktikumsangebote, Wissensnetzwerk. Sofort anschreiben.",
    priority: "hoch",
  },
  {
    name: "Jugend hackt / OKF Deutschland",
    role: "Hackathon & Civic Tech Programm",
    org: "Open Knowledge Foundation Deutschland",
    url: "https://jugendhackt.org",
    why: "Direktes Zielpublikum (12–18 Jahre, technikaffin). Juni-Event in Berlin ideal für ersten Auftritt. Langfristig: Projektpartnerschaft.",
    priority: "hoch",
  },
  {
    name: "Mareen Brauer",
    role: "Programmleiterin Jugendförderung",
    org: "Jugend- und Familienstiftung des Landes Berlin (JFSB)",
    email: "brauer@jfsb.de",
    url: "https://jfsb.de",
    why: "Hauptansprechperson für Berliner Jugendförderung — Berliner Jugendbudget, Playground Berlin. Direkt kontaktieren für Beratungstermin.",
    priority: "hoch",
  },
  {
    name: "AlgorithmWatch",
    role: "Algorithmische Transparenz & Datenkompetenz",
    org: "AlgorithmWatch",
    address: "Boyenstraße 4, 10115 Berlin",
    email: "jobs@algorithmwatch.org",
    url: "https://algorithmwatch.org",
    why: "Thematischer Überschneidungsbereich: Algorithmen, Medienkompetenzen, Civic Tech. Netzwerk + mögliche Kooperation für W13/W14-Inhalte.",
    priority: "mittel",
  },
  {
    name: "Landesjugendring Berlin",
    role: "Dachverband der Berliner Jugendverbände",
    org: "Landesjugendring Berlin",
    url: "https://ljrberlin.de",
    why: "Koordiniert Förderinformationen und regionale Netzwerke. Mitgliedschaft kann LJP-Antrag stärken. Beratung für neue Vereine.",
    priority: "mittel",
  },
  {
    name: "Politik zum Anfassen e.V.",
    role: "Politische Bildung & Partizipation",
    org: "Politik zum Anfassen e.V.",
    url: "https://www.politikzumanfassen.de/mitmachen/praktikum/",
    why: "Bietet Praktika für Studierende (Poli/SozPäd/SozArbeit). Netzwerk für Jugendpartizipation. Kooperationsmodell prüfen.",
    priority: "mittel",
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("de-DE", { day: "2-digit", month: "short", year: "numeric" });
}

function daysUntil(iso: string): number {
  return Math.ceil((new Date(iso).getTime() - Date.now()) / 86400000);
}

function isUpcoming(e: CalendarEntry): boolean {
  if (!e.date) return false;
  return daysUntil(e.date) >= 0;
}

// ── Section wrapper ───────────────────────────────────────────────────────────

function Section({ title, children, right }: { title: string; children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="bg-white rounded-lg border border-[#e5e0d8]">
      <div className="px-5 py-4 border-b border-[#e5e0d8] flex items-center justify-between">
        <h2 className="font-sans text-sm font-medium text-[#1a1a1a] tracking-wide uppercase">{title}</h2>
        {right}
      </div>
      <div className="px-5 py-4">{children}</div>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

type Tab = "kalender" | "netzwerk";

export default function KalenderPage() {
  const [tab, setTab] = useState<Tab>("kalender");
  const [showPast, setShowPast] = useState(false);
  const [contactFilter, setContactFilter] = useState<"all" | "hoch">("hoch");

  const upcoming = ENTRIES.filter((e) => e.date && isUpcoming(e) && !e.past).sort(
    (a, b) => new Date(a.date!).getTime() - new Date(b.date!).getTime()
  );
  const recurring = ENTRIES.filter((e) => !e.date || e.category === "recurring");
  const past = ENTRIES.filter((e) => e.date && (!isUpcoming(e) || e.past));

  const visibleContacts =
    contactFilter === "hoch"
      ? CONTACTS.filter((c) => c.priority === "hoch")
      : CONTACTS;

  const tabs: { key: Tab; label: string }[] = [
    { key: "kalender", label: "Kalender & Events" },
    { key: "netzwerk", label: "Netzwerk & Kontakte" },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display text-3xl text-[#1a1a1a]">Kalender</h1>
        <p className="mt-1 text-sm font-sans text-[#6b6b6b]">
          Förderfristen · Events · Abgeordnete · Organisationen
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 border-b border-[#e5e0d8]">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 text-sm font-sans transition-colors border-b-2 -mb-px ${
              tab === t.key
                ? "border-[#1a3d4d] text-[#1a3d4d] font-medium"
                : "border-transparent text-[#6b6b6b] hover:text-[#1a1a1a]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ── KALENDER TAB ── */}
      {tab === "kalender" && (
        <div className="space-y-5">

          {/* Upcoming */}
          <Section title={`Bevorstehend (${upcoming.length})`}>
            {upcoming.length === 0 ? (
              <p className="text-sm font-sans text-[#6b6b6b]">Keine bevorstehenden Termine.</p>
            ) : (
              <ul className="space-y-0 divide-y divide-[#f0ede8]">
                {upcoming.map((e) => {
                  const days = daysUntil(e.date!);
                  const meta = CATEGORY_META[e.category];
                  return (
                    <li key={e.id} className="py-3.5 first:pt-0 last:pb-0">
                      <div className="flex items-start gap-4">
                        {/* Date block */}
                        <div className="shrink-0 w-16 text-right">
                          <p className="text-sm font-sans font-medium text-[#1a1a1a] tabular-nums">
                            {new Date(e.date!).toLocaleDateString("de-DE", { day: "2-digit", month: "short" })}
                          </p>
                          <p className={`text-xs font-sans tabular-nums ${days <= 14 ? "text-red-600 font-medium" : "text-[#6b6b6b]"}`}>
                            {days === 0 ? "heute" : days === 1 ? "morgen" : `${days}d`}
                          </p>
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-0.5">
                            <span className={`text-[10px] font-sans font-medium px-1.5 py-0.5 rounded border ${meta.color}`}>
                              {meta.label}
                            </span>
                            <span className="text-sm font-sans font-medium text-[#1a1a1a]">{e.title}</span>
                          </div>
                          {e.detail && (
                            <p className="text-xs font-sans text-[#6b6b6b] leading-relaxed">{e.detail}</p>
                          )}
                          {e.url && (
                            <a
                              href={e.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-1 inline-block text-xs font-sans text-[#1a3d4d] hover:underline"
                            >
                              {e.urlLabel ?? e.url}
                            </a>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </Section>

          {/* Recurring */}
          <Section title="Wiederkehrend & rollierend">
            <ul className="space-y-0 divide-y divide-[#f0ede8]">
              {recurring.map((e) => {
                const meta = CATEGORY_META[e.category];
                return (
                  <li key={e.id} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 w-16 flex justify-end pt-0.5">
                        <span className={`inline-block w-2 h-2 rounded-full ${meta.dot}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-0.5">
                          <span className={`text-[10px] font-sans font-medium px-1.5 py-0.5 rounded border ${meta.color}`}>
                            {meta.label}
                          </span>
                          <span className="text-sm font-sans font-medium text-[#1a1a1a]">{e.title}</span>
                        </div>
                        {e.recurrence && (
                          <p className="text-xs font-sans text-[#1a3d4d] mb-0.5">{e.recurrence}</p>
                        )}
                        {e.detail && (
                          <p className="text-xs font-sans text-[#6b6b6b] leading-relaxed">{e.detail}</p>
                        )}
                        {e.url && (
                          <a
                            href={e.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 inline-block text-xs font-sans text-[#1a3d4d] hover:underline"
                          >
                            {e.urlLabel ?? e.url}
                          </a>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Section>

          {/* Past (collapsible) */}
          <div className="bg-white rounded-lg border border-[#e5e0d8]">
            <button
              onClick={() => setShowPast(!showPast)}
              className="w-full px-5 py-4 flex items-center justify-between hover:bg-[#fafaf8] transition-colors"
            >
              <h2 className="font-sans text-sm font-medium text-[#6b6b6b] tracking-wide uppercase">
                Vergangen ({past.length})
              </h2>
              <span className="text-xs font-sans text-[#6b6b6b]">{showPast ? "▲ zuklappen" : "▼ anzeigen"}</span>
            </button>
            {showPast && (
              <div className="px-5 pb-4 border-t border-[#e5e0d8]">
                <ul className="space-y-0 divide-y divide-[#f0ede8]">
                  {past.map((e) => (
                    <li key={e.id} className="py-3 first:pt-3">
                      <div className="flex items-start gap-4">
                        <div className="shrink-0 w-16 text-right">
                          <p className="text-xs font-sans text-[#9ca3af] tabular-nums">
                            {formatDate(e.date!)}
                          </p>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-sans text-[#9ca3af]">{e.title}</p>
                          {e.detail && (
                            <p className="text-xs font-sans text-[#c4bfb8] leading-relaxed">{e.detail}</p>
                          )}
                          {e.url && (
                            <a
                              href={e.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-0.5 inline-block text-xs font-sans text-[#9ca3af] hover:underline"
                            >
                              {e.urlLabel ?? e.url}
                            </a>
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

        </div>
      )}

      {/* ── NETZWERK TAB ── */}
      {tab === "netzwerk" && (
        <div className="space-y-5">

          {/* Filter */}
          <div className="flex gap-2">
            <button
              onClick={() => setContactFilter("hoch")}
              className={`text-xs font-sans px-3 py-1.5 rounded border transition-colors ${
                contactFilter === "hoch"
                  ? "bg-[#1a1a1a] text-white border-[#1a1a1a]"
                  : "text-[#6b6b6b] border-[#d4d0c8] hover:border-[#1a1a1a]"
              }`}
            >
              Priorität: Hoch ({CONTACTS.filter((c) => c.priority === "hoch").length})
            </button>
            <button
              onClick={() => setContactFilter("all")}
              className={`text-xs font-sans px-3 py-1.5 rounded border transition-colors ${
                contactFilter === "all"
                  ? "bg-[#1a1a1a] text-white border-[#1a1a1a]"
                  : "text-[#6b6b6b] border-[#d4d0c8] hover:border-[#1a1a1a]"
              }`}
            >
              Alle ({CONTACTS.length})
            </button>
          </div>

          {/* Abgeordnete */}
          <Section title="Abgeordnetenhaus Berlin">
            <p className="text-xs font-sans text-[#6b6b6b] mb-4 leading-relaxed">
              Ausschuss-Sitzungen sind öffentlich — hingehen, zuhören, nach der Sitzung ansprechen.
              Kontakt über{" "}
              <a href="https://www.abgeordnetenwatch.de/berlin/19" target="_blank" rel="noopener noreferrer" className="text-[#1a3d4d] hover:underline">
                abgeordnetenwatch.de
              </a>{" "}
              möglich (öffentliche Fragen).
            </p>
            <ul className="space-y-0 divide-y divide-[#f0ede8]">
              {visibleContacts
                .filter((c) => c.org === "Abgeordnetenhaus Berlin")
                .map((c) => (
                  <li key={c.name} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-0.5">
                          <span className="text-sm font-sans font-medium text-[#1a1a1a]">{c.name}</span>
                          {c.party && (
                            <span className="text-xs font-sans text-[#6b6b6b] px-1.5 py-0.5 rounded bg-[#f5f3ee] border border-[#e5e0d8]">
                              {c.party}
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-sans text-[#6b6b6b] mb-1">{c.role}</p>
                        <p className="text-xs font-sans text-[#1a1a1a] leading-relaxed">{c.why}</p>
                        {c.url && (
                          <a
                            href={c.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 inline-block text-xs font-sans text-[#1a3d4d] hover:underline"
                          >
                            Profil ansehen
                          </a>
                        )}
                      </div>
                      <span
                        className={`shrink-0 text-[10px] font-sans px-1.5 py-0.5 rounded border ${
                          c.priority === "hoch"
                            ? "text-red-700 bg-red-50 border-red-200"
                            : "text-[#6b6b6b] border-[#d4d0c8]"
                        }`}
                      >
                        {c.priority}
                      </span>
                    </div>
                  </li>
                ))}
            </ul>
          </Section>

          {/* Organizations */}
          <Section title="Organisationen & Praktika">
            <ul className="space-y-0 divide-y divide-[#f0ede8]">
              {visibleContacts
                .filter((c) => c.org !== "Abgeordnetenhaus Berlin")
                .map((c) => (
                  <li key={c.name} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-0.5">
                          <span className="text-sm font-sans font-medium text-[#1a1a1a]">{c.name}</span>
                          <span className="text-xs font-sans text-[#6b6b6b]">— {c.org}</span>
                        </div>
                        {c.address && (
                          <p className="text-xs font-sans text-[#6b6b6b] mb-0.5">{c.address}</p>
                        )}
                        {c.email && (
                          <p className="text-xs font-mono text-[#6b6b6b] mb-1">{c.email}</p>
                        )}
                        <p className="text-xs font-sans text-[#1a1a1a] leading-relaxed">{c.why}</p>
                        {c.url && (
                          <a
                            href={c.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 inline-block text-xs font-sans text-[#1a3d4d] hover:underline"
                          >
                            Website besuchen
                          </a>
                        )}
                      </div>
                      <span
                        className={`shrink-0 text-[10px] font-sans px-1.5 py-0.5 rounded border ${
                          c.priority === "hoch"
                            ? "text-red-700 bg-red-50 border-red-200"
                            : "text-[#6b6b6b] border-[#d4d0c8]"
                        }`}
                      >
                        {c.priority}
                      </span>
                    </div>
                  </li>
                ))}
            </ul>
          </Section>

          {/* Tool resources */}
          <Section title="Tool-Ressourcen">
            <p className="text-xs font-sans text-[#6b6b6b] mb-4">Anleitungen und Einstiegsressourcen für die eingesetzten Tools.</p>
            <ul className="space-y-2">
              {[
                { label: "n8n — Offizielle Dokumentation", url: "https://docs.n8n.io" },
                { label: "n8n — Community Forum", url: "https://community.n8n.io" },
                { label: "Make (Integromat) — Akademie", url: "https://www.make.com/en/academy" },
                { label: "Pocketbase — Dokumentation", url: "https://pocketbase.io/docs" },
                { label: "Anthropic API — Docs", url: "https://docs.anthropic.com" },
                { label: "Traefik — Getting Started", url: "https://doc.traefik.io/traefik/getting-started/quick-start/" },
                { label: "Synthesia — Help Center", url: "https://help.synthesia.io" },
                { label: "ElevenLabs — Docs", url: "https://elevenlabs.io/docs" },
                { label: "abgeordnetenwatch.de — Berlin", url: "https://www.abgeordnetenwatch.de/berlin/19" },
                { label: "Förder-Datenbank Berlin (JFSB)", url: "https://jfsb.de" },
              ].map((r) => (
                <li key={r.url}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-sans text-[#1a3d4d] hover:underline"
                  >
                    {r.label}
                  </a>
                </li>
              ))}
            </ul>
          </Section>

        </div>
      )}
    </div>
  );
}
