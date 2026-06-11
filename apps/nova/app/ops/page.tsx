"use client";

import Link from "next/link";

// ── Design Tokens (matching content-studio) ───────────────────────────────────

const card: React.CSSProperties = {
  background: "#0f1923",
  border: "1px solid #1a2d44",
  borderRadius: 12,
};

const label: React.CSSProperties = {
  fontSize: 10,
  color: "#475569",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  fontFamily: "JetBrains Mono, monospace",
};

const mono: React.CSSProperties = {
  fontFamily: "JetBrains Mono, monospace",
};

// ── KPI Tile ──────────────────────────────────────────────────────────────────

function KpiTile({ label: lbl, value }: { label: string; value: string }) {
  return (
    <div style={{ ...card, padding: "22px 24px" }}>
      <p style={{ ...label, marginBottom: 12 }}>{lbl}</p>
      <p style={{ fontSize: 38, fontWeight: 700, color: "#e2e8f0", lineHeight: 1, letterSpacing: "-0.03em" }}>
        {value}
      </p>
    </div>
  );
}

// ── Generic Tile ──────────────────────────────────────────────────────────────

function Tile({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ ...card, padding: "22px 24px" }}>
      <p style={{ ...label, marginBottom: 16 }}>{title}</p>
      {children}
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function TradingPage() {
  return (
    <div style={{ padding: "40px 44px", maxWidth: 1080 }}>

      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <p style={{ ...label, marginBottom: 8 }}>System</p>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em", lineHeight: 1 }}>
          Trading
        </h1>
        <p style={{ fontSize: 13, color: "#475569", marginTop: 8 }}>
          Platzhalter — Struktur folgt, sobald du weißt wie du EAs &amp; Strategien visualisieren willst.
        </p>
      </div>

      {/* KPI Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 14 }}>
        <KpiTile label="EAs aktiv" value="—" />
        <KpiTile label="Win Rate" value="—" />
        <KpiTile label="P&L heute" value="—" />
      </div>

      {/* Wide placeholder */}
      <div style={{ ...card, padding: "60px 40px", textAlign: "center", marginBottom: 14 }}>
        <p style={{ fontSize: 14, color: "#475569", marginBottom: 8 }}>Strategie- &amp; EA-Übersicht</p>
        <p style={{ ...mono, fontSize: 11, color: "#1e3050" }}>
          Visualisierung offen — du entscheidest die Form
        </p>
      </div>

      {/* Bottom row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Tile title="Offene Positionen">
          <p style={{ fontSize: 12, color: "#334155" }}>— keine Daten —</p>
        </Tile>
        <Tile title="Nächste Optimierung">
          <p style={{ fontSize: 12, color: "#334155" }}>— noch nicht geplant —</p>
        </Tile>
      </div>

      {/* Back link */}
      <div style={{ marginTop: 32 }}>
        <Link href="/content-studio" style={{ ...mono, fontSize: 11, color: "#7c3aed", textDecoration: "none" }}>
          ← Content Studio
        </Link>
      </div>

    </div>
  );
}
