"use client";

import { useState } from "react";
import { Link2, Film, Sparkles, RotateCcw, AlertTriangle } from "lucide-react";
import { S, COLORS, PageHeader, TextField, TextArea, Spinner, SpinKeyframes } from "@/app/ugc/ui";

interface Angle { hook: string; angle: string; ageGroup: string; rationale: string; }
interface BriefResult { usp: string; audience: string; angles: Angle[]; }

export default function ProduktePage() {
  const [url, setUrl] = useState("");
  const [client, setClient] = useState("");
  const [broll, setBroll] = useState("");
  const [loading, setLoading] = useState(false);
  const [brief, setBrief] = useState<BriefResult | null>(null);

  async function analyze() {
    setLoading(true);
    setBrief(null);
    try {
      const res = await fetch("/api/ugc/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "analyze-url", url, client }),
      });
      const d = await res.json();
      setBrief(d.error ? null : d);
      if (d.error) alert(d.error);
    } catch {
      alert("Fehler. ANTHROPIC_API_KEY_CONTENT prüfen.");
    }
    setLoading(false);
  }

  const ok = url.trim().startsWith("http");
  const brollMissing = broll.trim().length === 0;

  return (
    <div style={{ padding: "40px 44px", maxWidth: 980 }}>
      <PageHeader title="Produkte & Briefs" subtitle="Produkt-URL rein → USP, Zielgruppe, 3 Hook-Angles + passende Avatar-Altersgruppe" />

      <div style={{ ...S.card, padding: "22px 24px", marginBottom: 20 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
          <div>
            <p style={{ ...S.label, marginBottom: 6 }}>Kunde</p>
            <TextField value={client} onChange={setClient} placeholder="z.B. GlowSkin DE" />
          </div>
          <div>
            <p style={{ ...S.label, marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
              <Link2 size={11} /> Produkt-URL
            </p>
            <TextField value={url} onChange={setUrl} placeholder="https://shop.de/produkt/..." />
          </div>
        </div>

        {/* B-Roll Pflichtfeld */}
        <div style={{ marginBottom: 16 }}>
          <p style={{ ...S.label, marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
            <Film size={11} /> B-Roll-Assets <span style={{ color: brollMissing ? COLORS.amber : COLORS.green }}>* Pflicht</span>
          </p>
          <TextArea
            value={broll}
            onChange={setBroll}
            placeholder="URLs zu echten Produkt-Clips: Unboxing, Auftragen, Halten, Review-Snippets. Diese legt Remotion bildschirmfüllend über den Avatar — DAS verhindert den 'AI-Bot'-Look."
            rows={3}
          />
          {brollMissing && (
            <p style={{ ...S.mono, fontSize: 10, color: COLORS.amber, marginTop: 6, display: "flex", alignItems: "center", gap: 6 }}>
              <AlertTriangle size={11} /> Ohne B-Roll wirkt das Video wie eine billige KI-Anzeige. Mindestens 1 Clip eintragen.
            </p>
          )}
        </div>

        <button onClick={analyze} disabled={!ok || loading} style={{ ...S.purpleBtn, opacity: ok ? 1 : 0.4 }}>
          {loading && <Spinner />} {loading ? "Analysiere URL..." : "Brief generieren →"}
        </button>
      </div>

      {brief && (
        <div style={{ ...S.card, padding: "22px 24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <Sparkles size={14} color="#7c3aed" strokeWidth={2} />
            <h3 style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>Brief</h3>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
            <div style={{ background: COLORS.input, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "12px 16px" }}>
              <p style={{ ...S.label, marginBottom: 6 }}>USP</p>
              <p style={{ fontSize: 12, color: "#cbd5e1", lineHeight: 1.6 }}>{brief.usp}</p>
            </div>
            <div style={{ background: COLORS.input, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "12px 16px" }}>
              <p style={{ ...S.label, marginBottom: 6 }}>Zielgruppe</p>
              <p style={{ fontSize: 12, color: "#cbd5e1", lineHeight: 1.6 }}>{brief.audience}</p>
            </div>
          </div>

          <p style={{ ...S.label, marginBottom: 10 }}>3 Hook-Angles</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {brief.angles?.map((a, i) => (
              <div key={i} style={{ background: COLORS.input, border: `1px solid ${COLORS.border}`, borderRadius: 9, padding: "14px 16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, marginBottom: 6 }}>
                  <p style={{ fontSize: 13, color: "#e2e8f0", fontWeight: 500, lineHeight: 1.4 }}>{a.hook}</p>
                  <span style={{ ...S.mono, fontSize: 10, color: "#a78bfa", background: "rgba(124,58,237,0.14)", padding: "3px 8px", borderRadius: 6, flexShrink: 0, whiteSpace: "nowrap" }}>
                    {a.ageGroup}
                  </span>
                </div>
                <p style={{ fontSize: 11, color: "#94a3b8", marginBottom: 4 }}>{a.angle}</p>
                <p style={{ fontSize: 10, color: "#475569" }}>{a.rationale}</p>
              </div>
            ))}
          </div>

          <p style={{ ...S.mono, fontSize: 11, color: "#475569", marginTop: 18 }}>
            → Angle wählen und in <span style={{ color: "#a78bfa" }}>Produktion</span> übernehmen für Script + Render.
          </p>
        </div>
      )}

      <SpinKeyframes />
    </div>
  );
}
