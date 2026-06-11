"use client";

import { useState } from "react";
import { Wallet, TrendingUp, Receipt } from "lucide-react";
import { S, COLORS, PageHeader } from "@/app/ugc/ui";

// Fixkosten Phase 1 (monatlich, grob in EUR)
const COSTS = [
  { tool: "Creatify Pro", usd: 49 },
  { tool: "ElevenLabs Starter", usd: 5 },
  { tool: "Anthropic API (Schätzung)", usd: 12 },
  { tool: "AWS Lambda (Render)", usd: 3 },
];

const PACKAGES = [
  { name: "Single", videos: 1, price: 120 },
  { name: "Starter (5)", videos: 5, price: 500 },
  { name: "Retainer (8/mo)", videos: 8, price: 1000 },
];

export default function FinanzenPage() {
  const [clients, setClients] = useState(0);
  const avgRetainer = 1000;
  const revenue = clients * avgRetainer;
  const fixedUsd = COSTS.reduce((a, c) => a + c.usd, 0);
  const fixedEur = Math.round(fixedUsd * 0.92);
  const marginalPerVideo = 4; // EUR
  const videos = clients * 8;
  const marginal = videos * marginalPerVideo;
  const profit = revenue - fixedEur - marginal;
  const marginPct = revenue > 0 ? Math.round((profit / revenue) * 100) : 0;

  return (
    <div style={{ padding: "40px 44px", maxWidth: 1000 }}>
      <PageHeader title="Finanzen" subtitle="Umsatz − Tool-Kosten = Netto-Marge. Ziel: 5.000 – 10.000 € / Monat." />

      {/* Slider Simulation */}
      <div style={{ ...S.card, padding: "22px 24px", marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <p style={S.label}>Aktive Retainer-Kunden (Simulation)</p>
          <span style={{ ...S.mono, fontSize: 16, color: "#a78bfa", fontWeight: 700 }}>{clients}</span>
        </div>
        <input type="range" min={0} max={12} value={clients} onChange={e => setClients(+e.target.value)} style={{ width: "100%", accentColor: "#7c3aed" }} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginTop: 20 }}>
          <Stat label="Umsatz / Monat" value={`${revenue.toLocaleString("de-DE")} €`} Icon={TrendingUp} color={revenue >= 5000 ? COLORS.green : COLORS.text} />
          <Stat label="Kosten (fix + marginal)" value={`${(fixedEur + marginal).toLocaleString("de-DE")} €`} Icon={Receipt} color={COLORS.text} />
          <Stat label={`Netto-Marge (${marginPct}%)`} value={`${profit.toLocaleString("de-DE")} €`} Icon={Wallet} color={profit > 0 ? COLORS.green : COLORS.textDim} />
        </div>
        {revenue > 0 && revenue < 5000 && <p style={{ ...S.mono, fontSize: 11, color: COLORS.amber, marginTop: 14 }}>Noch unter 5k-Ziel — {Math.ceil((5000 - revenue) / avgRetainer)} Kunde(n) fehlen.</p>}
        {revenue >= 5000 && <p style={{ ...S.mono, fontSize: 11, color: COLORS.green, marginTop: 14 }}>Ziel erreicht ✓ ({videos} Videos/Monat, ~{marginalPerVideo}€ Stückkosten).</p>}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Fixkosten */}
        <div style={{ ...S.card, padding: "22px 24px" }}>
          <h3 style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", marginBottom: 14 }}>Fixkosten / Monat (Phase 1)</h3>
          {COSTS.map(c => (
            <div key={c.tool} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderTop: "1px solid #182030" }}>
              <span style={{ fontSize: 12, color: "#94a3b8" }}>{c.tool}</span>
              <span style={{ ...S.mono, fontSize: 12, color: "#cbd5e1" }}>${c.usd}</span>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0 0", borderTop: "1px solid #1e3050", marginTop: 6 }}>
            <span style={{ ...S.mono, fontSize: 12, color: "#a78bfa" }}>Summe</span>
            <span style={{ ...S.mono, fontSize: 12, color: "#a78bfa", fontWeight: 700 }}>${fixedUsd} (~{fixedEur} €)</span>
          </div>
          <p style={{ ...S.mono, fontSize: 10, color: COLORS.amber, marginTop: 12 }}>Phase 0: ~0–19 € (Trials). Erst nach bestandenem Sample-Gate auf Phase 1 wechseln.</p>
        </div>

        {/* Pakete */}
        <div style={{ ...S.card, padding: "22px 24px" }}>
          <h3 style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", marginBottom: 14 }}>Preis-Pakete</h3>
          {PACKAGES.map(p => (
            <div key={p.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderTop: "1px solid #182030" }}>
              <div>
                <p style={{ fontSize: 13, color: "#e2e8f0", fontWeight: 500 }}>{p.name}</p>
                <p style={{ ...S.mono, fontSize: 10, color: "#475569" }}>{p.videos} Video(s)</p>
              </div>
              <span style={{ ...S.mono, fontSize: 14, color: "#a78bfa", fontWeight: 700 }}>{p.price} €</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, Icon, color }: { label: string; value: string; Icon: React.ElementType; color: string }) {
  return (
    <div style={{ background: COLORS.input, border: `1px solid ${COLORS.border}`, borderRadius: 9, padding: "14px 16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={S.label}>{label}</span>
        <Icon size={14} color="#1e3050" />
      </div>
      <p style={{ fontSize: 22, fontWeight: 700, color, letterSpacing: "-0.02em" }}>{value}</p>
    </div>
  );
}
