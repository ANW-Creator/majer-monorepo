"use client";

import { useState } from "react";
import { Send, RotateCcw, Copy, ExternalLink } from "lucide-react";
import { S, COLORS, PageHeader, TextField, TextArea, Spinner, OutputBox, Pill, SpinKeyframes } from "@/app/ugc/ui";

const SOURCES = [
  { id: "joinbrands", label: "JoinBrands",  url: "https://joinbrands.com", note: "250k Creator · TikTok-Shop-Affiliate" },
  { id: "insense",    label: "Insense",     url: "https://insense.pro",    note: "Beauty/Fashion/Wellness · Spark Ads" },
  { id: "billo",      label: "Billo",       url: "https://billo.app",      note: "Schnell · günstig · Brief-basiert" },
  { id: "tiktok-cm",  label: "TikTok CM",   url: "https://creatormarketplace.tiktok.com", note: "Offizieller Marktplatz" },
  { id: "cold",       label: "Cold",        url: "",                       note: "DM/E-Mail direkt an Brands" },
];

const STAGES = ["lead", "kontaktiert", "verhandlung", "aktiv", "bezahlt"] as const;

export default function AbnehmerPage() {
  const [source, setSource] = useState("joinbrands");

  // Outreach-Generator
  const [brand, setBrand] = useState("");
  const [niche, setNiche] = useState("");
  const [channel, setChannel] = useState("DM");
  const [angle, setAngle] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  async function generate() {
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/ugc/outreach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "outreach", brand, niche, channel, angle, source }),
      });
      const d = await res.json();
      setResult(d.content || d.error || "Keine Antwort.");
    } catch {
      setResult("Fehler. ANTHROPIC_API_KEY_CONTENT prüfen.");
    }
    setLoading(false);
  }

  const ok = brand.trim().length > 1 && niche.trim().length > 1;

  return (
    <div style={{ padding: "40px 44px", maxWidth: 1080 }}>
      <PageHeader title="Abnehmer" subtitle="Leads finden, qualifizieren, gewinnen — von Lead bis Bezahlt" />

      {/* ── Quellen ─────────────────────────────── */}
      <p style={{ ...S.label, marginBottom: 10 }}>Quellen</p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
        {SOURCES.map(s => (
          <button
            key={s.id}
            onClick={() => setSource(s.id)}
            style={{
              textAlign: "left", padding: "10px 14px", borderRadius: 8, cursor: "pointer",
              background: source === s.id ? "rgba(124,58,237,0.14)" : COLORS.input,
              border: `1px solid ${source === s.id ? "rgba(124,58,237,0.4)" : COLORS.border}`,
              minWidth: 150,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
              <span style={{ ...S.mono, fontSize: 12, color: source === s.id ? "#a78bfa" : "#94a3b8" }}>{s.label}</span>
              {s.url && <ExternalLink size={11} color="#475569" />}
            </div>
            <span style={{ fontSize: 10, color: "#334155" }}>{s.note}</span>
          </button>
        ))}
      </div>

      {/* ── Pipeline ────────────────────────────── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10, marginBottom: 32 }}>
        {STAGES.map(stage => (
          <div key={stage} style={{ ...S.card, padding: "14px 12px", minHeight: 140 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <Pill status={stage} />
              <span style={{ ...S.mono, fontSize: 11, color: "#475569" }}>0</span>
            </div>
            <p style={{ fontSize: 10, color: "#334155", lineHeight: 1.5 }}>
              {stage === "lead" && "Neue Kontakte aus Quellen."}
              {stage === "kontaktiert" && "Outreach raus, Antwort offen."}
              {stage === "verhandlung" && "Preis/Paket in Klärung."}
              {stage === "aktiv" && "Briefs in Produktion."}
              {stage === "bezahlt" && "Rechnung beglichen → MRR."}
            </p>
          </div>
        ))}
      </div>

      {/* ── Outreach-Generator ──────────────────── */}
      <div style={{ ...S.card, padding: "22px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 18 }}>
          <Send size={14} color="#7c3aed" strokeWidth={2} />
          <h3 style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>Outreach generieren</h3>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
          <div>
            <p style={{ ...S.label, marginBottom: 6 }}>Brand / Shop</p>
            <TextField value={brand} onChange={setBrand} placeholder="z.B. GlowSkin DE" />
          </div>
          <div>
            <p style={{ ...S.label, marginBottom: 6 }}>Nische</p>
            <TextField value={niche} onChange={setNiche} placeholder="z.B. Beauty / Skincare" />
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 14, marginBottom: 16 }}>
          <div>
            <p style={{ ...S.label, marginBottom: 6 }}>Kanal</p>
            <div style={{ display: "flex", gap: 6 }}>
              {["DM", "E-Mail"].map(c => (
                <button key={c} onClick={() => setChannel(c)} style={{
                  ...S.ghostBtn, flex: 1, justifyContent: "center",
                  ...(channel === c ? { borderColor: "rgba(124,58,237,0.4)", color: "#a78bfa", background: "rgba(124,58,237,0.1)" } : {}),
                }}>{c}</button>
              ))}
            </div>
          </div>
          <div>
            <p style={{ ...S.label, marginBottom: 6 }}>Angle (optional)</p>
            <TextField value={angle} onChange={setAngle} placeholder="z.B. 90% günstiger als Creator-Shootings, unendliche Varianten" />
          </div>
        </div>

        {!result ? (
          <button onClick={generate} disabled={!ok || loading} style={{ ...S.purpleBtn, opacity: ok ? 1 : 0.4 }}>
            {loading && <Spinner />} {loading ? "Generiere..." : "Outreach generieren →"}
          </button>
        ) : (
          <>
            <div style={{ marginBottom: 14 }}><OutputBox maxHeight={260}>{result}</OutputBox></div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setResult("")} style={S.ghostBtn}><RotateCcw size={12} /> Neu</button>
              <button onClick={() => navigator.clipboard.writeText(result)} style={S.purpleBtn}><Copy size={12} /> Kopieren</button>
            </div>
          </>
        )}
      </div>

      <SpinKeyframes />
    </div>
  );
}
