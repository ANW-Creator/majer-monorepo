"use client";

import { useState } from "react";
import { Share2, Copy, PlayCircle, Globe } from "lucide-react";
import { S, COLORS, PageHeader } from "@/app/ugc/ui";

const NICHES = ["Beauty", "Tech", "Fashion", "Health", "Home"];

export default function PortfolioPage() {
  const [niche, setNiche] = useState("Beauty");
  const shareUrl = "nova.majer-digital.de/p/ugc-demo";

  return (
    <div style={{ padding: "40px 44px", maxWidth: 1080 }}>
      <PageHeader
        title="Portfolio"
        subtitle="Verkaufs-Asset — beste Renders nach Nische. Öffentlich teilbar, kein Backend sichtbar."
        right={
          <button onClick={() => navigator.clipboard.writeText("https://" + shareUrl)} style={S.purpleBtn}>
            <Share2 size={12} /> Share-Link kopieren
          </button>
        }
      />

      {/* Öffentlicher Link */}
      <div style={{ ...S.card, padding: "16px 20px", marginBottom: 24, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Globe size={15} color="#7c3aed" />
          <div>
            <p style={{ ...S.label, marginBottom: 2 }}>Öffentlicher Showcase</p>
            <p style={{ ...S.mono, fontSize: 12, color: "#a78bfa" }}>{shareUrl}</p>
          </div>
        </div>
        <button onClick={() => navigator.clipboard.writeText("https://" + shareUrl)} style={{ ...S.ghostBtn }}><Copy size={12} /> Kopieren</button>
      </div>

      {/* Nischen-Filter */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {NICHES.map(n => (
          <button key={n} onClick={() => setNiche(n)} style={{ ...S.ghostBtn, ...(niche === n ? { borderColor: "rgba(124,58,237,0.4)", color: "#a78bfa", background: "rgba(124,58,237,0.1)" } : {}) }}>{n}</button>
        ))}
      </div>

      {/* Grid (leer in Phase 0) */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {[0, 1, 2, 3].map(i => (
          <div key={i} style={{ ...S.card, aspectRatio: "9 / 16", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <PlayCircle size={28} color="#1e3050" />
            <span style={{ ...S.mono, fontSize: 10, color: "#334155" }}>Slot frei</span>
          </div>
        ))}
      </div>

      <p style={{ ...S.mono, fontSize: 11, color: "#475569", marginTop: 20, lineHeight: 1.7 }}>
        Phase 1: 3–5 beste {niche}-Renders hier einhängen. Footer-Hinweis „AI-generierte synthetische Creator" für Plattform-Compliance.
        Link geht an Leads, wenn sie nach Beispielen fragen.
      </p>
    </div>
  );
}
