"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";

// Agent-City Dashboard — Bürger-Grid nach Säulen + Live-Event-Feed.
// Liest /api/city/citizens + /api/city/events. Design-Tokens wie content-studio/ops.
// Siehe agents/city/_master/dashboard-spec.md.

type PillarKey = "verein" | "commercial" | "trading" | "infra";

type Citizen = {
  id: string;
  name: string;
  pillar: PillarKey;
  source: string;
  status: string;
  lastEvent: string | null;
  lastTs: string | null;
};

type CityEvent = {
  ts: string;
  citizen: string;
  pillar: string;
  type: string;
  status: string;
  msg: string;
};

const PILLARS: { key: PillarKey; label: string; color: string }[] = [
  { key: "verein", label: "Verein (gemeinnützig)", color: "#3b82f6" },
  { key: "commercial", label: "Commercial", color: "#8b5cf6" },
  { key: "trading", label: "Trading", color: "#14b8a6" },
  { key: "infra", label: "Infra / Meta", color: "#f59e0b" },
];

function statusColor(s: string): string {
  switch (s) {
    case "done": return "#22c55e";
    case "running": return "#f59e0b";
    case "blocked": return "#ef4444";
    case "waiting_approval": return "#fb923c";
    default: return "#475569"; // geplant
  }
}

const mono: React.CSSProperties = { fontFamily: "JetBrains Mono, monospace" };
const label: React.CSSProperties = {
  fontSize: 10, color: "#475569", textTransform: "uppercase",
  letterSpacing: "0.08em", fontFamily: "JetBrains Mono, monospace",
};
const card: React.CSSProperties = { background: "#0f1923", border: "1px solid #1a2d44", borderRadius: 12 };

function CitizenCard({ c }: { c: Citizen }) {
  return (
    <Link href={`/city/${c.id}`} style={{ textDecoration: "none", display: "block" }}>
      <div style={{ ...card, padding: "12px 14px", marginBottom: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <span style={{
            width: 8, height: 8, borderRadius: "50%", background: statusColor(c.status),
            boxShadow: c.status === "running" ? `0 0 8px ${statusColor(c.status)}` : "none", flexShrink: 0,
          }} />
          <span style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 600 }}>{c.name}</span>
        </div>
        <p style={{ ...mono, fontSize: 10, color: "#64748b", margin: 0 }}>
          {c.status}{c.lastEvent ? ` · ${c.lastEvent}` : ""}
        </p>
      </div>
    </Link>
  );
}

export default function CityPage() {
  const [citizens, setCitizens] = useState<Citizen[]>([]);
  const [events, setEvents] = useState<CityEvent[]>([]);
  const [err, setErr] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const [cRes, eRes] = await Promise.all([
        fetch("/api/city/citizens", { cache: "no-store" }),
        fetch("/api/city/events?limit=20", { cache: "no-store" }),
      ]);
      const c = await cRes.json();
      const e = await eRes.json();
      setCitizens(c.citizens ?? []);
      setEvents(e.events ?? []);
      setErr(null);
    } catch (x) {
      setErr(String(x));
    }
  }, []);

  useEffect(() => {
    load();
    const t = setInterval(load, 5000); // live-ish poll
    return () => clearInterval(t);
  }, [load]);

  return (
    <div style={{ background: "#0a0e14", minHeight: "100vh", padding: "32px 28px", color: "#e2e8f0" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginBottom: 4 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.03em", margin: 0 }}>Agent City</h1>
        <span style={{ ...label }}>{citizens.length} Bürger · live</span>
        <Link href="/city/approvals" style={{ ...mono, fontSize: 12, color: "#38bdf8", marginLeft: "auto", textDecoration: "none" }}>HITL-Inbox →</Link>
      </div>
      <p style={{ ...mono, fontSize: 11, color: "#64748b", marginTop: 6, marginBottom: 24 }}>
        Säulen bewusst getrennt. HITL bleibt bei Heinrich. {err ? `Fehler: ${err}` : ""}
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
        {PILLARS.map((p) => {
          const list = citizens.filter((c) => c.pillar === p.key);
          return (
            <div key={p.key}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <span style={{ width: 10, height: 10, borderRadius: 2, background: p.color }} />
                <span style={{ ...label, color: p.color }}>{p.label}</span>
                <span style={{ ...mono, fontSize: 10, color: "#475569" }}>{list.length}</span>
              </div>
              {list.length === 0
                ? <p style={{ ...mono, fontSize: 11, color: "#334155" }}>—</p>
                : list.map((c) => <CitizenCard key={c.id} c={c} />)}
            </div>
          );
        })}
      </div>

      <div style={{ ...card, padding: "18px 20px" }}>
        <p style={{ ...label, marginBottom: 14 }}>Event-Feed</p>
        {events.length === 0
          ? <p style={{ ...mono, fontSize: 12, color: "#475569" }}>noch keine Events</p>
          : events.map((e, i) => (
            <div key={i} style={{ display: "flex", gap: 12, padding: "6px 0", borderBottom: i < events.length - 1 ? "1px solid #141f2e" : "none" }}>
              <span style={{ ...mono, fontSize: 10, color: "#475569", flexShrink: 0, width: 120 }}>{e.ts.slice(5, 16).replace("T", " ")}</span>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: statusColor(e.status), marginTop: 5, flexShrink: 0 }} />
              <span style={{ fontSize: 12, color: "#cbd5e1" }}><b style={{ color: "#e2e8f0" }}>{e.citizen}</b> — {e.msg}</span>
            </div>
          ))}
      </div>
    </div>
  );
}
