"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import type { Task, ContentItem } from "@/lib/pocketbase";
import type { AgentConfig } from "@/lib/agents";

// ─── Types ───────────────────────────────────────────────────────────────────

interface AgentWithStatus extends AgentConfig {
  computed_status: string;
}

interface VereinStatus {
  registration: boolean;
  website: boolean;
  vereinskonto: boolean;
  workshops: number;
  ljp_days: number;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function daysUntil(dateStr: string): number {
  const target = new Date(dateStr);
  const now = new Date();
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

const MODULE_COLORS: Record<string, string> = {
  verein: "bg-[#1a3d4d] text-white",
  trading: "bg-violet-600 text-white",
  privat: "bg-amber-500 text-white",
  projects: "bg-emerald-600 text-white",
};

const STATUS_DOT: Record<string, string> = {
  active: "bg-emerald-400",
  standby: "bg-yellow-400",
  frozen: "bg-red-400",
  error: "bg-red-600",
};

// ─── Widget Wrappers ──────────────────────────────────────────────────────────

function Widget({
  title,
  href,
  children,
}: {
  title: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-lg border border-[#e5e0d8] flex flex-col">
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#e5e0d8]">
        <h2 className="font-sans text-sm font-medium text-[#1a1a1a] tracking-wide uppercase">
          {title}
        </h2>
        <Link
          href={href}
          className="text-xs text-[#1a3d4d] font-sans hover:underline"
        >
          Alle ansehen
        </Link>
      </div>
      <div className="flex-1 px-5 py-4">{children}</div>
    </div>
  );
}

// ─── Task Widget ──────────────────────────────────────────────────────────────

function TasksWidget() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/tasks?status=open")
      .then((r) => r.json())
      .then((d) => {
        if (d.error) setError(true);
        setTasks((d.tasks ?? []).slice(0, 5));
      })
      .catch(() => setError(true));
  }, []);

  if (error) {
    return (
      <p className="text-sm text-[#6b6b6b] font-sans">
        Pocketbase nicht verbunden —{" "}
        <Link href="/tasks" className="text-[#1a3d4d] hover:underline">
          Tasks manuell öffnen
        </Link>
      </p>
    );
  }
  if (tasks.length === 0) {
    return <p className="text-sm text-[#6b6b6b] font-sans">Keine offenen Aufgaben.</p>;
  }
  return (
    <ul className="space-y-2">
      {tasks.map((t) => (
        <li key={t.id} className="flex items-center gap-3">
          <span
            className={`inline-block shrink-0 px-1.5 py-0.5 rounded text-[10px] font-sans font-medium ${
              MODULE_COLORS[t.module] ?? "bg-[#6b6b6b] text-white"
            }`}
          >
            {t.module}
          </span>
          <span className="text-sm font-sans text-[#1a1a1a] truncate">{t.title}</span>
          <span className="ml-auto shrink-0 text-xs font-sans text-[#6b6b6b]">
            P{t.priority}
          </span>
        </li>
      ))}
    </ul>
  );
}

// ─── Agent Widget ─────────────────────────────────────────────────────────────

function AgentsWidget() {
  const [agents, setAgents] = useState<AgentWithStatus[]>([]);

  useEffect(() => {
    fetch("/api/agents")
      .then((r) => r.json())
      .then((d) => setAgents(d.agents ?? []));
  }, []);

  return (
    <div className="space-y-3">
      {agents.map((agent) => (
        <div key={agent.id} className="flex items-start gap-3">
          <span
            className={`mt-1.5 inline-block shrink-0 w-2 h-2 rounded-full ${
              STATUS_DOT[agent.computed_status] ?? STATUS_DOT.standby
            }`}
          />
          <div className="min-w-0">
            <p className="text-sm font-sans font-medium text-[#1a1a1a]">{agent.name}</p>
            <p className="text-xs font-sans text-[#6b6b6b]">{agent.role}</p>
          </div>
          <span className="ml-auto shrink-0 text-xs font-sans text-[#6b6b6b] capitalize">
            {agent.computed_status}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Verein Widget ────────────────────────────────────────────────────────────

function VereinWidget() {
  const ljp_days = daysUntil("2026-10-31");

  const checks: { label: string; done: boolean; pending?: boolean }[] = [
    { label: "Vereinsregistrierung eingereicht", done: true },
    { label: "Domain: majer-bildung.de", done: true },
    { label: "E-Mail: vorstand@ + schatzmeister@", done: true },
    { label: "Vereinssitz / Domizil Berlin", done: false, pending: true },
    { label: "e.V.-Eintragung (Amtsgericht)", done: false },
    { label: "Vereinskonto", done: false },
    { label: "Website live", done: false },
  ];

  return (
    <div className="space-y-3">
      <ul className="space-y-1.5">
        {checks.map((c) => (
          <li key={c.label} className="flex items-center gap-2.5">
            <span
              className={`inline-block shrink-0 w-4 h-4 rounded-sm border text-center text-[10px] leading-4 ${
                c.done
                  ? "border-[#1a3d4d] bg-[#1a3d4d] text-white"
                  : c.pending
                    ? "border-amber-400 bg-amber-50 text-amber-600"
                    : "border-[#d4d0c8] text-transparent"
              }`}
            >
              {c.done ? "✓" : c.pending ? "…" : " "}
            </span>
            <span className={`text-sm font-sans ${c.done ? "text-[#6b6b6b]" : "text-[#1a1a1a]"}`}>
              {c.label}
            </span>
          </li>
        ))}
      </ul>
      <div className="pt-2 border-t border-[#e5e0d8]">
        <p className="text-xs font-sans text-[#6b6b6b]">
          LJP-Frist:{" "}
          <span className={`font-medium ${ljp_days < 90 ? "text-red-600" : "text-[#1a3d4d]"}`}>
            {ljp_days} Tage
          </span>
        </p>
      </div>
    </div>
  );
}

// ─── Termine Widget ───────────────────────────────────────────────────────────

const COCKPIT_TERMINE = [
  { date: "2026-06-19", label: "Jugend hackt Berlin", type: "Event", url: "https://jugendhackt.org" },
  { date: "2026-09-01", label: "LJP-Erstentwurf intern fertig", type: "Pflicht", url: null },
  { date: "2026-09-30", label: "DSEE Förderantrag", type: "Förderfrist", url: null },
  { date: "2026-10-31", label: "Landesjugendplan Berlin", type: "Förderfrist", url: null },
];

const TERMINE_COLORS: Record<string, string> = {
  Event: "text-[#1a3d4d] bg-[#f0f7fa]",
  Pflicht: "text-amber-700 bg-amber-50",
  Förderfrist: "text-red-700 bg-red-50",
};

function TermineWidget() {
  const upcoming = COCKPIT_TERMINE
    .map((t) => ({ ...t, days: daysUntil(t.date) }))
    .filter((t) => t.days >= 0)
    .slice(0, 4);

  return (
    <ul className="space-y-2.5">
      {upcoming.map((t) => (
        <li key={t.date} className="flex items-center gap-3">
          <div className="shrink-0 w-10 text-right">
            <span className={`text-xs font-sans font-medium tabular-nums ${t.days <= 14 ? "text-red-600" : "text-[#6b6b6b]"}`}>
              {t.days === 0 ? "heute" : `${t.days}d`}
            </span>
          </div>
          <span className={`shrink-0 text-[10px] font-sans px-1.5 py-0.5 rounded ${TERMINE_COLORS[t.type] ?? ""}`}>
            {t.type}
          </span>
          {t.url ? (
            <a href={t.url} target="_blank" rel="noopener noreferrer" className="text-sm font-sans text-[#1a3d4d] hover:underline truncate">
              {t.label}
            </a>
          ) : (
            <span className="text-sm font-sans text-[#1a1a1a] truncate">{t.label}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

// ─── Content Widget ───────────────────────────────────────────────────────────

function ContentWidget() {
  const [items, setItems] = useState<ContentItem[]>([]);

  useEffect(() => {
    fetch("/api/content")
      .then((r) => r.json())
      .then((d) => setItems((d.items ?? []).slice(0, 3)));
  }, []);

  const STATUS_STYLE: Record<string, string> = {
    draft: "text-[#6b6b6b]",
    approved: "text-emerald-600",
    published: "text-[#1a3d4d]",
  };

  if (items.length === 0) {
    return (
      <p className="text-sm text-[#6b6b6b] font-sans">
        Noch kein Content.{" "}
        <Link href="/content" className="text-[#1a3d4d] hover:underline">
          Erste Idee eingeben
        </Link>
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item.id} className="flex items-center gap-3">
          <span className="text-xs font-sans text-[#6b6b6b] uppercase tracking-wide shrink-0">
            {item.type}
          </span>
          <span className="text-sm font-sans text-[#1a1a1a] truncate">{item.title}</span>
          <span className={`ml-auto shrink-0 text-xs font-sans capitalize ${STATUS_STYLE[item.status] ?? ""}`}>
            {item.status}
          </span>
        </li>
      ))}
    </ul>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CockpitPage() {
  const [now, setNow] = useState(new Date());
  const tick = useCallback(() => setNow(new Date()), []);

  useEffect(() => {
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [tick]);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl text-[#1a1a1a]">Cockpit</h1>
        <p className="mt-1 text-sm font-sans text-[#6b6b6b]">
          {now.toLocaleDateString("de-DE", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>

      {/* Widget Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        <Widget title="Verein — Status" href="/verein">
          <VereinWidget />
        </Widget>

        <Widget title="Nächste Termine" href="/kalender">
          <TermineWidget />
        </Widget>

        <Widget title="Offene Aufgaben" href="/tasks">
          <TasksWidget />
        </Widget>

        <Widget title="Content-Pipeline" href="/content">
          <ContentWidget />
        </Widget>

        <Widget title="Agenten" href="/agents">
          <AgentsWidget />
        </Widget>
      </div>
    </div>
  );
}
