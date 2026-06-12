"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";

// HITL-Approval-Inbox. Heinrichs zentraler Freigabe-Ort: Bürger fragen, er entscheidet Ja/Nein.

type Approval = {
  id: string;
  ts: string;
  citizen: string;
  pillar: string;
  action: string;
  detail: string;
  guardrail: string;
  status: "pending" | "approved" | "rejected";
  decidedTs: string | null;
};

const mono: React.CSSProperties = { fontFamily: "JetBrains Mono, monospace" };
const label: React.CSSProperties = { fontSize: 10, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em", ...{ fontFamily: "JetBrains Mono, monospace" } };
const card: React.CSSProperties = { background: "#0f1923", border: "1px solid #1a2d44", borderRadius: 12 };

function gColor(g: string) { return g === "PASS" ? "#22c55e" : g === "WARN" ? "#f59e0b" : g === "BLOCK" ? "#ef4444" : "#475569"; }

export default function ApprovalsPage() {
  const [items, setItems] = useState<Approval[]>([]);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    const r = await fetch("/api/city/approvals", { cache: "no-store" });
    const d = await r.json();
    setItems(d.approvals ?? []);
  }, []);

  useEffect(() => { load(); const t = setInterval(load, 5000); return () => clearInterval(t); }, [load]);

  async function decide(id: string, decision: "approved" | "rejected") {
    setBusy(id);
    await fetch("/api/city/approvals", {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, decision }),
    });
    await load();
    setBusy(null);
  }

  const pending = items.filter((a) => a.status === "pending");
  const decided = items.filter((a) => a.status !== "pending");

  return (
    <div style={{ background: "#0a0e14", minHeight: "100vh", padding: "32px 28px", color: "#e2e8f0" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginBottom: 20 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.03em", margin: 0 }}>HITL-Inbox</h1>
        <span style={label}>{pending.length} offen</span>
        <Link href="/city" style={{ ...mono, fontSize: 11, color: "#38bdf8", marginLeft: "auto", textDecoration: "none" }}>← City</Link>
      </div>

      {pending.length === 0 && <p style={{ ...mono, fontSize: 12, color: "#475569" }}>Keine offenen Freigaben.</p>}

      {pending.map((a) => (
        <div key={a.id} style={{ ...card, padding: "16px 18px", marginBottom: 12 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 8 }}>
            <span style={{ color: "#e2e8f0", fontWeight: 600, fontSize: 14 }}>{a.citizen}</span>
            <span style={{ ...mono, fontSize: 10, color: "#64748b" }}>{a.pillar}</span>
            <span style={{ ...mono, fontSize: 10, color: gColor(a.guardrail), border: `1px solid ${gColor(a.guardrail)}`, borderRadius: 4, padding: "1px 6px" }}>guardrail: {a.guardrail}</span>
          </div>
          <p style={{ fontSize: 13, color: "#cbd5e1", margin: "0 0 4px" }}><b>{a.action}</b></p>
          <p style={{ ...mono, fontSize: 11, color: "#94a3b8", margin: "0 0 14px" }}>{a.detail}</p>
          <div style={{ display: "flex", gap: 10 }}>
            <button disabled={busy === a.id} onClick={() => decide(a.id, "approved")}
              style={{ background: "#15803d", color: "#fff", border: "none", borderRadius: 8, padding: "7px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Ja</button>
            <button disabled={busy === a.id} onClick={() => decide(a.id, "rejected")}
              style={{ background: "transparent", color: "#f87171", border: "1px solid #7f1d1d", borderRadius: 8, padding: "7px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Nein</button>
          </div>
        </div>
      ))}

      {decided.length > 0 && (
        <>
          <p style={{ ...label, marginTop: 28, marginBottom: 12 }}>Entschieden</p>
          {decided.map((a) => (
            <div key={a.id} style={{ display: "flex", gap: 10, padding: "6px 0", ...mono, fontSize: 11 }}>
              <span style={{ color: a.status === "approved" ? "#22c55e" : "#f87171", width: 70 }}>{a.status === "approved" ? "Ja" : "Nein"}</span>
              <span style={{ color: "#94a3b8" }}>{a.citizen} — {a.action}</span>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
