"use client";

import Link from "next/link";
import { Briefcase, Clapperboard, Wallet, Target, Plus } from "lucide-react";
import { S, PageHeader } from "@/app/ugc/ui";

const GOAL_MIN = 5000;
const GOAL_MAX = 10000;

function Kpi({ label, value, sub, Icon }: { label: string; value: string; sub?: string; Icon: React.ElementType }) {
  return (
    <div style={{ ...S.card, padding: "22px 24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <span style={S.label}>{label}</span>
        <Icon size={16} color="#1e3050" strokeWidth={1.5} />
      </div>
      <p style={{ fontSize: 34, fontWeight: 700, color: "#e2e8f0", lineHeight: 1, letterSpacing: "-0.03em" }}>{value}</p>
      {sub && <p style={{ fontSize: 11, color: "#475569", marginTop: 8 }}>{sub}</p>}
    </div>
  );
}

function GoalGauge({ mrr }: { mrr: number }) {
  const pct = Math.min(100, Math.round((mrr / GOAL_MAX) * 100));
  const minPct = (GOAL_MIN / GOAL_MAX) * 100;
  return (
    <div style={{ ...S.card, padding: "22px 24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Target size={14} color="#7c3aed" strokeWidth={2} />
          <h3 style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>Ziel: 5.000 – 10.000 € / Monat</h3>
        </div>
        <span style={{ ...S.mono, fontSize: 13, color: "#a78bfa", fontWeight: 700 }}>{mrr.toLocaleString("de-DE")} €</span>
      </div>
      <div style={{ position: "relative", height: 12, background: "#0a1220", borderRadius: 20, border: "1px solid #1a2d44", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, width: `${pct}%`, background: "linear-gradient(90deg,#6d28d9,#a855f7)", borderRadius: 20 }} />
        <div style={{ position: "absolute", top: -3, bottom: -3, left: `${minPct}%`, width: 2, background: "#22c55e" }} title="5k Mindestziel" />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
        <span style={{ ...S.mono, fontSize: 10, color: "#475569" }}>0 €</span>
        <span style={{ ...S.mono, fontSize: 10, color: "#22c55e" }}>5k Minimum</span>
        <span style={{ ...S.mono, fontSize: 10, color: "#475569" }}>10k €</span>
      </div>
    </div>
  );
}

export default function UgcOverview() {
  // Phase 0: alles leer/0 bis erste Daten in JarvisVault/UGC liegen.
  const mrr = 0;

  return (
    <div style={{ padding: "40px 44px", maxWidth: 1080 }}>
      <PageHeader
        title="UGC Studio"
        subtitle="Synthetische Creator für TikTok Shops & DTC-Brands — Pipeline auf einen Blick"
        right={
          <Link href="/ugc/produktion" style={{
            display: "inline-flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 8,
            background: "rgba(124,58,237,0.14)", border: "1px solid rgba(124,58,237,0.3)",
            color: "#a78bfa", fontSize: 12, ...S.mono, textDecoration: "none", fontWeight: 500,
          }}>
            <Plus size={13} /> Neues Video
          </Link>
        }
      />

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
          <Kpi label="Aktive Abnehmer" value="0" sub="Lead → Bezahlt" Icon={Briefcase} />
          <Kpi label="Offene Deliverables" value="0" sub="in Produktion" Icon={Clapperboard} />
          <Kpi label="MRR" value="0 €" sub="wiederkehrend" Icon={Wallet} />
          <Kpi label="Pipeline-Wert" value="0 €" sub="gewichtet" Icon={Target} />
        </div>

        <GoalGauge mrr={mrr} />

        <div style={{ ...S.card, padding: "22px 24px" }}>
          <h3 style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", marginBottom: 14 }}>Nächste Schritte (Phase 0 — Beweis)</h3>
          {[
            { n: "1", t: "Abnehmer-Quellen sichten", d: "JoinBrands / Insense / Billo / TikTok Creator Marketplace — Leads anlegen.", href: "/ugc/abnehmer" },
            { n: "2", t: "Produkt-Brief generieren", d: "Produkt-URL einfügen → 3 Hook-Angles + Avatar-Altersgruppe.", href: "/ugc/produkte" },
            { n: "3", t: "Sample-Video produzieren", d: "Script → Audio → Avatar (Aurora) → B-Roll-Assembly. Augen-Test: 150% kundenreif?", href: "/ugc/produktion" },
          ].map(x => (
            <Link key={x.n} href={x.href} style={{ textDecoration: "none" }}>
              <div style={{ display: "flex", gap: 14, alignItems: "flex-start", padding: "12px 0", borderTop: x.n === "1" ? "none" : "1px solid #182030" }}>
                <span style={{ ...S.mono, fontSize: 11, color: "#a78bfa", background: "rgba(124,58,237,0.14)", borderRadius: 6, padding: "4px 9px", flexShrink: 0 }}>{x.n}</span>
                <div>
                  <p style={{ fontSize: 13, color: "#e2e8f0", fontWeight: 500 }}>{x.t}</p>
                  <p style={{ fontSize: 11, color: "#475569", marginTop: 3 }}>{x.d}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
