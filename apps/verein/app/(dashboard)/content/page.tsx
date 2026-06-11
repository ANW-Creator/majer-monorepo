"use client";

import { useEffect, useState } from "react";
import type { ContentItem, ContentType, ContentStatus } from "@/lib/pocketbase";

// ── Static content library data ──────────────────────────────────────────────

const PLAYLISTS = [
  {
    id: "P10",
    title: "Grundlagen: Was ist Mündigkeit?",
    saule: "Fundament / Einstieg",
    desc: "Wer ist MAJER? Was bedeutet Mündigkeit? Warum beginnt niemand sonst hier?",
    videos: [
      "Mündigkeit — das Wort das die Bildung vergessen hat",
      "Warum beginnt Bildung immer in der Mitte? — MAJER erklärt seinen Ansatz",
      "40% — was eine Bildungsstudie über Deutschland sagt und was wir dagegen tun",
      "Das 5-Säulen-Modell: Eine Karte durch MAJERs Curriculum",
      "Was ist der Impact-Pass — und warum kein Zertifikat ihn ersetzen kann",
    ],
  },
  {
    id: "P1",
    title: "Innere Ordnung",
    saule: "Säule 1 / W1–W7",
    desc: "Werkzeuge: Transaktionsanalyse, Stoizismus, Kahneman, TA-Antreiber.",
    videos: [
      "Wer bist du, wenn niemand zuschaut? (Das ist keine rhetorische Frage)",
      "Warum reagierst du eigentlich so? — Das Drei-Zustands-Modell nach Eric Berne",
      "Die 5 Antreiber — welcher Satz läuft in dir im Hintergrund?",
      "Was Marcus Aurelius vor Krisen gemacht hat — und was du davon heute noch nutzen kannst",
      "System 1 hat gerade für dich entschieden — merksts du?",
    ],
  },
  {
    id: "P2",
    title: "Wie mein Kopf entscheidet",
    saule: "Säule 1 / W5–W6",
    desc: "Biases, Heuristiken, kognitive Last. Was passiert im Körper bevor du handelst?",
    videos: [
      "Warum schlechte Entscheidungen fast nie dumm sind — Kahneman erklärt",
      "H.A.L.T. — Die 4 Zustände in denen du keine wichtigen Entscheidungen treffen solltest",
      "Was hat dein Frontalhirn mit Whatsapp-Streit zu tun?",
      "Cognitive Load — warum du nach 6 Stunden Schule keine guten Entscheidungen mehr triffst",
      "Der Unterschied zwischen Fehlschluss und Fehler — und warum es wichtig ist",
    ],
  },
  {
    id: "P3",
    title: "Die Welt verstehen",
    saule: "Säule 2 / W8–W12",
    desc: "Geopolitik, Demografie, Infrastruktur, Macht. Kein Aktivismus — nur Struktur.",
    videos: [
      "Warum Schulstress nie aufhört — Systemtheorie erklärt es in 10 Minuten",
      "Was ein Bleistift über Globalisierung weiß das du nicht weißt",
      "Warum China und USA sich nicht einfach einigen können — Dalios Zyklen-Modell",
      "Seekabel, seltene Erden, Rechenzentren — wo liegt das Internet wirklich?",
      "Demografie ist Schicksal? — Was Bevölkerungszahlen über die nächsten 30 Jahre sagen",
    ],
  },
  {
    id: "P4",
    title: "Macht und Ökonomie",
    saule: "Säule 2 / W11–W12, W19",
    desc: "Wie Geld, Lobbying und Anreizstrukturen Entscheidungen formen.",
    videos: [
      "Wer hat das eigentlich entschieden? — Lobbyismus in Deutschland erklärt",
      "Spieltheorie: Warum alle immer das Falsche wählen — Prisoners Dilemma",
      "Klarna, Ratenzahlung, BNPL — wer verdient wirklich?",
      "Warum Geld emotional ist — und was Morgan Housel darüber sagt",
      "Abgeordnetenwatch und die offene Frage: Wer repräsentiert wen?",
    ],
  },
  {
    id: "P5",
    title: "Digitale Mechanismen",
    saule: "Säule 2 (digital) / W13–W14, W21",
    desc: "Algorithmen, Aufmerksamkeitsökonomie, Epistemic Metabolism.",
    videos: [
      "TikToks Businessmodell in 7 Minuten — was sie verkaufen ist nicht das was du siehst",
      "Filter Bubble vs. Echo Chamber — das ist nicht dasselbe. Hier ist der Unterschied",
      "Was ist geistiger Müll? — Epistemic Metabolism als Konzept",
      "Tim Wu und die 150-jährige Geschichte der Aufmerksamkeitsökonomie",
      "Wie Algorithmen Bestätigung vor Wahrheit priorisieren — und warum das kein Unfall ist",
    ],
  },
  {
    id: "P6",
    title: "Kommunikation und Sprache",
    saule: "Säule 3 / W15–W19",
    desc: "Präzise ausdrücken. Zuhören. Konflikte bestehen.",
    videos: [
      "Die Grenzen meiner Sprache — Wittgenstein in 8 Minuten für Nicht-Philosophen",
      "Beobachtung vs. Bewertung — der Unterschied der Gespräche rettet",
      "Warum 75% der Menschen in Aschs Experiment gelogen haben — und was das über Zivilcourage sagt",
      "Labeled — die FBI-Verhandlungstechnik die in jedem Gespräch funktioniert",
      "Was ist ein Narrativ? — Und welche Rolle soll ein TikTok-Video dir geben?",
    ],
  },
  {
    id: "P7",
    title: "Wir statt Ich",
    saule: "Säule 3 (kollektiv) / W20",
    desc: "Interdependenz, Proxemik, kollektives Handeln.",
    videos: [
      "Proxemik: Was dein Körper kommuniziert bevor du den Mund aufmachst",
      "Warum Einzelpersonen Systeme nicht ändern können — und was stattdessen funktioniert",
      "Das Drama-Dreieck verlassen — in Gruppen die sich im Kreis drehen",
      "Thich Nhat Hanh und die Kunst des Zuhörens — was echte Empathie von Technik unterscheidet",
      "Interdependenz: Warum niemand wirklich unabhängig ist — und was das bedeutet",
    ],
  },
  {
    id: "P8",
    title: "Werkzeuge mit Kompass",
    saule: "Säule 4 / W21–W25",
    desc: "KI, No-Code, Automatisierung — mit ethischem Kompass.",
    videos: [
      "Was KI nicht kann — und warum das die wichtigste Frage der nächsten 10 Jahre ist",
      "Prompt Design als Denkspiegel — wie du KI benutzt um dich selbst zu hinterfragen",
      "Was der EU AI Act wirklich sagt — in 10 Minuten für Nicht-Juristen",
      "No-Code: Wer braucht keinen Programmierer mehr — und was bleibt trotzdem dem Menschen?",
      "Cyber-Resilienz: Was Google weiß — und wie du deinen digitalen Fußabdruck kennst",
    ],
  },
  {
    id: "P9",
    title: "Projekte und Wirkung",
    saule: "Säule 5 / W26–W30",
    desc: "Wie MAJER-Mitglieder echte Projekte bauen. Impact-Pass. Theory of Change.",
    videos: [
      "Der Widerstand — warum du kurz vor dem Anfang immer abbrichst (Pressfield)",
      "Was ist ein MVP? — Und warum der erste Schritt immer zu klein ist",
      "Impact-Pass: Was wenn ein Zertifikat nicht zeigt was du wirklich kannst?",
      "Theory of Change: Wie weißt du ob dein Projekt wirklich etwas verändert?",
      "Feedback-Schleifen im eigenen Projekt — Meadows auf deine Arbeit anwenden",
    ],
  },
];

const FORMATE = [
  { id: "F1", name: "Die Frage-Karte", duration: "30–60 Sek.", effort: "Niedrig", desc: "Eine einzige Frage, schwarze Karte, kein Schnitt. Keine Antwort — nur die Frage." },
  { id: "F2", name: "Das Konzept-Reel", duration: "60–90 Sek.", effort: "Mittel", desc: "Ein einziges Konzept, drei Sätze. Ein Alltagsbeispiel das sitzt." },
  { id: "F3", name: "Werkzeug in 3 Minuten", duration: "3–5 Min.", effort: "Mittel", desc: "Ein konkretes Werkzeug aus dem Curriculum. Direkt — keine Einleitung. Am Ende eine Übung." },
  { id: "F4", name: "Der Erklärungs-Gegensatz", duration: "8–15 Min.", effort: "Hoch", desc: "Zwei Konzepte oder Positionen präzise gegenübergestellt — ohne zu werten." },
  { id: "F5", name: "Die Quellen-Analyse", duration: "12–20 Min.", effort: "Hoch", desc: "Ein Buch oder Primärtext analysiert: Kernkonzept, was funktioniert, was missverstanden wurde." },
  { id: "F6", name: "Das Reaktions-Tagebuch", duration: "5–10 Teile", effort: "Niedrig-Mittel", desc: "7 Tage Reaktions-Tagebuch. Kein Performance. Echte Beobachtungen, echte Unsicherheiten." },
  { id: "F7", name: "Der Leitfaden", duration: "PDF, 6–20 S.", effort: "Mittel", desc: "Vollständiges Referenzmaterial zu einem Workshop. Werkzeug-Karte zum Aufheben." },
  { id: "F8", name: "Das Webinar-Recording", duration: "30–60 Min.", effort: "Hoch", desc: "Aufzeichnung einer kompletten Mündigkeits-Werkstatt. Eigenständig nutzbar ohne Live-Gruppe." },
  { id: "F9", name: "Die Live-Demo", duration: "15–25 Min.", effort: "Mittel", desc: "Eine reale Situation live mit MAJER-Werkzeug analysiert. Kein vorbereitetes Szenario." },
  { id: "F10", name: "Das Interview-Dossier", duration: "20–40 Min.", effort: "Hoch", desc: "Gespräch mit Praktikern — Schulmediation, Technik-Ethik, Gemeinwesenarbeit." },
  { id: "F11", name: "Die Fehler-Analyse", duration: "10–18 Min.", effort: "Mittel", desc: "Ein konkreter Denkfehler vollständig zerlegt. Nicht als Warnung — als Analyse." },
  { id: "F12", name: "Die Impact-Pass-Dokumentation", duration: "5–15 Min.", effort: "Niedrig", desc: "Ein Mitglied dokumentiert einen Impact-Pass-Eintrag — vollständig, echt, ungeschönt." },
  { id: "F13", name: "Buch in 5 Minuten", duration: "4–6 Min.", effort: "Mittel-Niedrig", desc: "Ein Buch aus der Bibliothek, destilliert auf das eine Konzept das zählt." },
  { id: "F14", name: "Das Altersgruppen-Experiment", duration: "12–20 Min.", effort: "Hoch", desc: "Dasselbe Werkzeug für drei Altersgruppen unterschiedlich eingeführt." },
  { id: "F15", name: "Die Systemkarten-Episode", duration: "15–20 Min.", effort: "Hoch", desc: "Ein komplexes Problem als Systemkarte visualisiert — mit Feedback-Loops und Tipping Points." },
];

const PRODUCTION_SEQUENCE = [
  {
    workshop: "W1 — Wer bist du?",
    formate: ["F1: Frage-Karte", "F5: Quellen-Analyse (Pascal)", "F7: Leitfaden"],
    priority: "Hoch",
  },
  {
    workshop: "W2 — Kontrolle",
    formate: ["F2: Konzept-Reel Stoizismus", "F3: Werkzeug ta eph' hēmin", "F7: Leitfaden"],
    priority: "Hoch",
  },
  {
    workshop: "W3 — Die 3 Ich-Zustände",
    formate: ["F2: Konzept-Reel TA", "F8: Webinar-Recording komplett", "F5: Quellen-Analyse Berne", "F7: Leitfaden"],
    priority: "Sehr hoch",
  },
];

// ── Type definitions ──────────────────────────────────────────────────────────

const CONTENT_TYPES: { value: ContentType; label: string; desc: string }[] = [
  { value: "short", label: "Short", desc: "60–90 Sek. — direkt, kein Intro" },
  { value: "long", label: "Long-Format", desc: "8–12 Min. — strukturiert mit Abschnitten" },
  { value: "post", label: "Post", desc: "Social Media — Hook + Text + Tags" },
];

const STATUS_COLORS: Record<ContentStatus, string> = {
  draft: "text-[#6b6b6b] border-[#d4d0c8]",
  approved: "text-emerald-700 border-emerald-300 bg-emerald-50",
  published: "text-[#1a3d4d] border-[#1a3d4d] bg-[#f0f7fa]",
};

const STATUS_LABEL: Record<ContentStatus, string> = {
  draft: "Entwurf",
  approved: "Freigegeben",
  published: "Veröffentlicht",
};

// ── Sub-components ────────────────────────────────────────────────────────────

function PlaylistsTab() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      {/* Production sequence */}
      <div className="bg-[#f5f3ee] rounded-lg border border-[#e5e0d8] p-4">
        <p className="text-xs font-sans font-medium text-[#1a1a1a] uppercase tracking-wide mb-3">
          Produktions-Reihenfolge — erste 3 Monate
        </p>
        <div className="space-y-2">
          {PRODUCTION_SEQUENCE.map((s) => (
            <div key={s.workshop} className="flex items-start gap-3">
              <span
                className={`shrink-0 mt-0.5 text-xs font-sans px-1.5 py-0.5 rounded border ${
                  s.priority === "Sehr hoch"
                    ? "text-[#1a3d4d] border-[#1a3d4d] bg-[#f0f7fa]"
                    : "text-[#6b6b6b] border-[#d4d0c8]"
                }`}
              >
                {s.priority}
              </span>
              <div>
                <p className="text-sm font-sans font-medium text-[#1a1a1a]">{s.workshop}</p>
                <p className="text-xs font-sans text-[#6b6b6b]">{s.formate.join(" · ")}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Playlist cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {PLAYLISTS.map((pl) => (
          <div key={pl.id} className="bg-white rounded-lg border border-[#e5e0d8] overflow-hidden">
            <button
              onClick={() => setExpanded(expanded === pl.id ? null : pl.id)}
              className="w-full px-4 py-3 text-left hover:bg-[#fafaf8] transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xs font-mono text-[#6b6b6b]">{pl.id}</span>
                    <span className="text-sm font-sans font-medium text-[#1a1a1a]">{pl.title}</span>
                  </div>
                  <p className="text-xs font-sans text-[#6b6b6b]">{pl.saule}</p>
                </div>
                <span className="shrink-0 text-xs font-sans text-[#6b6b6b] mt-0.5">
                  {expanded === pl.id ? "▲" : "▼"}
                </span>
              </div>
            </button>

            {expanded === pl.id && (
              <div className="px-4 pb-4 border-t border-[#e5e0d8]">
                <p className="text-xs font-sans text-[#6b6b6b] mt-3 mb-3 leading-relaxed">{pl.desc}</p>
                <ol className="space-y-1.5">
                  {pl.videos.map((v, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="shrink-0 text-xs font-mono text-[#d4d0c8] mt-0.5">{i + 1}.</span>
                      <span className="text-xs font-sans text-[#1a1a1a] leading-relaxed">{v}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function FormateTab() {
  const effortColors: Record<string, string> = {
    Niedrig: "text-emerald-700 border-emerald-200 bg-emerald-50",
    Mittel: "text-amber-700 border-amber-200 bg-amber-50",
    Hoch: "text-red-700 border-red-200 bg-red-50",
    "Niedrig-Mittel": "text-emerald-700 border-emerald-200 bg-emerald-50",
    "Mittel-Niedrig": "text-amber-700 border-amber-200 bg-amber-50",
  };

  return (
    <div className="space-y-2">
      <p className="text-xs font-sans text-[#6b6b6b] mb-4">
        15 Formate — von 30-Sekunden-Karte bis 60-Minuten-Webinar. Jedes Format passt zu mindestens einem Workshop-Typ.
      </p>
      {FORMATE.map((f) => (
        <div key={f.id} className="bg-white rounded-lg border border-[#e5e0d8] px-4 py-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                <span className="text-xs font-mono text-[#6b6b6b]">{f.id}</span>
                <span className="text-sm font-sans font-medium text-[#1a1a1a]">{f.name}</span>
                <span className="text-xs font-sans text-[#6b6b6b]">— {f.duration}</span>
              </div>
              <p className="text-xs font-sans text-[#6b6b6b] leading-relaxed">{f.desc}</p>
            </div>
            <span
              className={`shrink-0 text-xs font-sans px-1.5 py-0.5 rounded border ${
                effortColors[f.effort] ?? "text-[#6b6b6b] border-[#d4d0c8]"
              }`}
            >
              {f.effort}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function ContentPage() {
  const [tab, setTab] = useState<"new" | "playlists" | "formate" | ContentStatus>("playlists");
  const [items, setItems] = useState<ContentItem[]>([]);
  const [title, setTitle] = useState("");
  const [idea, setIdea] = useState("");
  const [type, setType] = useState<ContentType>("short");
  const [generating, setGenerating] = useState(false);
  const [generatedScript, setGeneratedScript] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    fetch("/api/content")
      .then((r) => r.json())
      .then((d) => setItems(d.items ?? []));
  };

  useEffect(load, []);

  const generate = async () => {
    if (!title.trim() || !idea.trim()) return;
    setGenerating(true);
    setGeneratedScript(null);
    setError(null);

    try {
      const r = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, type, idea }),
      });
      const d = await r.json();
      if (d.error) throw new Error(d.error);
      setGeneratedScript(d.script);
      load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unbekannter Fehler");
    }
    setGenerating(false);
  };

  const updateStatus = async (id: string, newStatus: ContentStatus) => {
    await fetch(`/api/content/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    }).catch(() => null);
    load();
  };

  const draftCount = items.filter((i) => i.status === "draft").length;
  const approvedCount = items.filter((i) => i.status === "approved").length;
  const publishedCount = items.filter((i) => i.status === "published").length;

  const tabs: { key: typeof tab; label: string }[] = [
    { key: "playlists", label: `Playlists (${PLAYLISTS.length})` },
    { key: "formate", label: `Formate (${FORMATE.length})` },
    { key: "new", label: "Neue Idee" },
    { key: "draft", label: `Entwürfe${draftCount > 0 ? ` (${draftCount})` : ""}` },
    { key: "approved", label: `Freigegeben${approvedCount > 0 ? ` (${approvedCount})` : ""}` },
    { key: "published", label: `Veröffentlicht${publishedCount > 0 ? ` (${publishedCount})` : ""}` },
  ];

  const filteredItems =
    tab === "draft" || tab === "approved" || tab === "published"
      ? items.filter((i) => i.status === tab)
      : [];

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display text-3xl text-[#1a1a1a]">Content-Pipeline</h1>
        <p className="mt-1 text-sm font-sans text-[#6b6b6b]">
          10 Playlists · 50 Video-Ideen · 15 Formate — Idee generieren — freigeben — veröffentlichen
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 border-b border-[#e5e0d8] overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`whitespace-nowrap px-4 py-2 text-sm font-sans transition-colors border-b-2 -mb-px ${
              tab === t.key
                ? "border-[#1a3d4d] text-[#1a3d4d] font-medium"
                : "border-transparent text-[#6b6b6b] hover:text-[#1a1a1a]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "playlists" && <PlaylistsTab />}

      {tab === "formate" && <FormateTab />}

      {tab === "new" && (
        <div className="space-y-5 max-w-2xl">
          {/* Type Selector */}
          <div>
            <label className="block text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide mb-2">
              Format
            </label>
            <div className="grid grid-cols-3 gap-3">
              {CONTENT_TYPES.map((ct) => (
                <button
                  key={ct.value}
                  onClick={() => setType(ct.value)}
                  className={`px-4 py-3 rounded-lg border text-left transition-colors ${
                    type === ct.value
                      ? "border-[#1a3d4d] bg-[#f0f7fa]"
                      : "border-[#d4d0c8] hover:border-[#1a3d4d]"
                  }`}
                >
                  <p className="text-sm font-sans font-medium text-[#1a1a1a]">{ct.label}</p>
                  <p className="text-xs font-sans text-[#6b6b6b] mt-0.5">{ct.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide mb-1.5">
              Titel / Thema *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 border border-[#d4d0c8] rounded-md text-sm font-sans text-[#1a1a1a] focus:outline-none focus:border-[#1a3d4d]"
              placeholder="z.B. Wie Algorithmen dein Denken formen"
            />
          </div>

          {/* Idea */}
          <div>
            <label className="block text-xs font-sans font-medium text-[#6b6b6b] uppercase tracking-wide mb-1.5">
              Idee / Kernaussage *
            </label>
            <textarea
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              className="w-full px-4 py-2.5 border border-[#d4d0c8] rounded-md text-sm font-sans text-[#1a1a1a] focus:outline-none focus:border-[#1a3d4d] resize-none h-28"
              placeholder="Was soll der Zuschauer verstehen oder fühlen? Welche Kernaussage, welches Beispiel, welcher Blickwinkel?"
            />
          </div>

          {error && (
            <p className="text-sm font-sans text-red-600">{error}</p>
          )}

          <button
            onClick={generate}
            disabled={!title.trim() || !idea.trim() || generating}
            className="px-6 py-2.5 bg-[#1a3d4d] text-white text-sm font-sans rounded-md hover:bg-[#2a5a70] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {generating ? "Generiere Skript..." : "Skript generieren"}
          </button>

          {generatedScript && (
            <div className="mt-6 bg-white rounded-lg border border-[#e5e0d8] p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-sans text-sm font-medium text-[#1a1a1a]">Generiertes Skript</h3>
                <button
                  onClick={() => navigator.clipboard.writeText(generatedScript)}
                  className="text-xs font-sans text-[#1a3d4d] hover:underline"
                >
                  Kopieren
                </button>
              </div>
              <pre className="text-sm font-sans text-[#1a1a1a] whitespace-pre-wrap leading-relaxed">
                {generatedScript}
              </pre>
            </div>
          )}
        </div>
      )}

      {(tab === "draft" || tab === "approved" || tab === "published") && (
        <div className="space-y-3">
          {filteredItems.length === 0 ? (
            <div className="bg-white rounded-lg border border-[#e5e0d8] px-5 py-12 text-center">
              <p className="text-sm font-sans text-[#6b6b6b]">Keine Einträge.</p>
            </div>
          ) : (
            filteredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-lg border border-[#e5e0d8] p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-sans text-sm font-medium text-[#1a1a1a]">{item.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-sans text-[#6b6b6b] uppercase">{item.type}</span>
                      <span className={`text-xs font-sans px-1.5 py-0.5 rounded border ${STATUS_COLORS[item.status]}`}>
                        {STATUS_LABEL[item.status]}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {item.status === "draft" && (
                      <button
                        onClick={() => updateStatus(item.id, "approved")}
                        className="text-xs font-sans text-emerald-600 border border-emerald-200 px-2 py-1 rounded hover:bg-emerald-50 transition-colors"
                      >
                        Freigeben
                      </button>
                    )}
                    {item.status === "approved" && (
                      <button
                        onClick={() => updateStatus(item.id, "published")}
                        className="text-xs font-sans text-[#1a3d4d] border border-[#1a3d4d] px-2 py-1 rounded hover:bg-[#f0f7fa] transition-colors"
                      >
                        Veröffentlichen
                      </button>
                    )}
                  </div>
                </div>
                <pre className="text-xs font-sans text-[#6b6b6b] whitespace-pre-wrap leading-relaxed max-h-40 overflow-y-auto">
                  {item.script}
                </pre>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
