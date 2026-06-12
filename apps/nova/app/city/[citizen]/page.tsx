"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

// Bürger-Detail-Reiter. Zeigt Status, Säule, Quelle + Event-Verlauf des Bürgers.

type Citizen = { id: string; name: string; pillar: string; source: string; status: string; lastEvent: string | null; lastTs: string | null };
type CityEvent = { ts: string; citizen: string; pillar: string; type: string; status: string; msg: string };

const mono: React.CSSProperties = { fontFamily: "JetBrains Mono, monospace" };
const label: React.CSSProperties = { fontSize: 10, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "JetBrains Mono, monospace" };
const card: React.CSSProperties = { background: "#0f1923", border: "1px solid #1a2d44", borderRadius: 12 };
const pColor: Record<string, string> = { verein: "#3b82f6", commercial: "#8b5cf6", trading: "#14b8a6", infra: "#f59e0b" };

export default function CitizenDetail() {
  const params = useParams<{ citizen: string }>();
  const id = params.citizen;
  const [c, setC] = useState<Citizen | null>(null);
  const [events, setEvents] = useState<CityEvent[]>([]);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    (async () => {
      const [cr, er] = await Promise.all([
        fetch("/api/city/citizens", { cache: "no-store" }),
        fetch("/api/city/events?limit=200", { cache: "no-store" }),
      ]);
      const cd = await cr.json();
      const ed = await er.json();
      const all: Citizen[] = [...(cd.citizens ?? []), ...(cd.quarantine ?? [])];
      const found = all.find((x) => x.id === id) ?? null;
      setC(found);
      setNotFound(!found);
      setEvents((ed.events ?? []).filter((e: CityEvent) => e.citizen === id));
    })();
  }, [id]);

  return (
    <div style={{ background: "#0a0e14", minHeight: "100vh", padding: "32px 28px", color: "#e2e8f0" }}>
      <Link href="/city" style={{ ...mono, fontSize: 11, color: "#38bdf8", textDecoration: "none" }}>← City</Link>
      {notFound && <p style={{ ...mono, color: "#f87171", marginTop: 20 }}>Bürger &quot;{id}&quot; nicht gefunden.</p>}
      {c && (
        <>
          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "14px 0 6px" }}>
            <span style={{ width: 12, height: 12, borderRadius: 3, background: pColor[c.pillar] ?? "#475569" }} />
            <h1 style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.03em", margin: 0 }}>{c.name}</h1>
          </div>
          <div style={{ display: "flex", gap: 18, ...mono, fontSize: 11, color: "#64748b", marginBottom: 22 }}>
            <span>id: {c.id}</span><span>säule: {c.pillar}</span><span>status: {c.status}</span><span>quelle: {c.source}</span>
          </div>

          <div style={{ ...card, padding: "18px 20px" }}>
            <p style={{ ...label, marginBottom: 14 }}>Event-Verlauf</p>
            {events.length === 0
              ? <p style={{ ...mono, fontSize: 12, color: "#475569" }}>noch keine Events</p>
              : events.map((e, i) => (
                <div key={i} style={{ display: "flex", gap: 12, padding: "6px 0", borderBottom: i < events.length - 1 ? "1px solid #141f2e" : "none" }}>
                  <span style={{ ...mono, fontSize: 10, color: "#475569", width: 120, flexShrink: 0 }}>{e.ts.slice(5, 16).replace("T", " ")}</span>
                  <span style={{ ...mono, fontSize: 10, color: "#64748b", width: 60, flexShrink: 0 }}>{e.status}</span>
                  <span style={{ fontSize: 12, color: "#cbd5e1" }}>{e.msg}</span>
                </div>
              ))}
          </div>
        </>
      )}
    </div>
  );
}
