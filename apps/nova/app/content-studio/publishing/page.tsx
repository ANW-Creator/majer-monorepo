"use client";

import { useState } from "react";
import { Upload, Copy, Check } from "lucide-react";

const S = {
  page:  { padding: "40px 44px", maxWidth: 900 } as React.CSSProperties,
  card:  { background: "#0f1923", border: "1px solid #1a2d44", borderRadius: 12 } as React.CSSProperties,
  mono:  { fontFamily: "JetBrains Mono, monospace" } as React.CSSProperties,
  label: { fontSize: 10, color: "#475569", textTransform: "uppercase" as const, letterSpacing: "0.08em", fontFamily: "JetBrains Mono, monospace" } as React.CSSProperties,
  input: { width: "100%", boxSizing: "border-box" as const, background: "#0a1220", border: "1px solid #1a2d44", borderRadius: 8, padding: "9px 14px", color: "#e2e8f0", fontSize: 12, outline: "none" } as React.CSSProperties,
  purpleBtn: { display: "flex", alignItems: "center", justifyContent: "center", gap: 8, width: "100%", padding: "11px 0", borderRadius: 9, background: "#7c3aed", border: "none", color: "#f1f5f9", fontSize: 13, fontFamily: "JetBrains Mono, monospace", cursor: "pointer", fontWeight: 500 } as React.CSSProperties,
};

interface Assets { description: string; tags: string; timestamps: string; pinnedComment: string; }

function CopyBtn({ text }: { text: string }) {
  const [c, setC] = useState(false);
  return (
    <button onClick={() => { navigator.clipboard.writeText(text); setC(true); setTimeout(() => setC(false), 2000); }}
      style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: "none", cursor: "pointer", padding: 0, color: c ? "#22c55e" : "#7c3aed", fontFamily: "JetBrains Mono, monospace", fontSize: 10 }}>
      {c ? <Check size={11} /> : <Copy size={11} />} {c ? "Copied" : "Copy"}
    </button>
  );
}

function Spinner() {
  return <span style={{ width: 13, height: 13, border: "2px solid rgba(255,255,255,0.25)", borderTopColor: "#fff", borderRadius: "50%", display: "inline-block", animation: "spin 0.7s linear infinite" }} />;
}

export default function PublishingPage() {
  const [title, setTitle] = useState("");
  const [transcript, setTranscript] = useState("");
  const [loading, setLoading] = useState(false);
  const [assets, setAssets] = useState<Assets | null>(null);

  async function generate() {
    setLoading(true);
    try {
      const res = await fetch("/api/content/script", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "description", title, transcript }) });
      setAssets(await res.json());
    } catch { setAssets({ description: "API-Fehler.", tags: "", timestamps: "", pinnedComment: "" }); }
    setLoading(false);
  }

  const sections: { key: keyof Assets; label: string }[] = [
    { key: "description",   label: "YouTube Description" },
    { key: "timestamps",    label: "Timestamps" },
    { key: "tags",          label: "Tags" },
    { key: "pinnedComment", label: "Pinned First Comment" },
  ];

  return (
    <div style={S.page}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" }}>Publishing</h1>
        <p style={{ fontSize: 12, color: "#475569", marginTop: 6 }}>Generate description, tags, and pinned comment from your transcript</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ ...S.card, padding: "22px 24px" }}>
          <p style={{ ...S.label, marginBottom: 10 }}>Video Title (optional)</p>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)}
            placeholder="e.g., I Built a Full LinkedIn Outreach Pipeline with Claude Code"
            style={S.input} />
        </div>

        <div style={{ ...S.card, padding: "22px 24px" }}>
          <p style={{ ...S.label, marginBottom: 10 }}>Video Script or Transcript (with timestamps)</p>
          <textarea value={transcript} onChange={e => setTranscript(e.target.value)}
            placeholder={"Paste your script or transcript here with timestamps...\n\n0:00\nOkay, so LinkedIn has over a billion members...\n0:45\nBefore we dive in, let me show you what we are building..."}
            rows={8} style={{ ...S.input, resize: "none" as const, lineHeight: 1.6 }} />
          <p style={{ ...S.mono, fontSize: 9, color: "#334155", marginTop: 6 }}>
            {transcript.length} characters · {transcript.split(/\s+/).filter(Boolean).length} words
          </p>
        </div>

        <button onClick={generate} disabled={loading || transcript.length < 100}
          style={{ ...S.purpleBtn, opacity: transcript.length >= 100 ? 1 : 0.4 }}>
          {loading && <Spinner />} <Upload size={14} />
          {loading ? "Generating..." : "Generate Publishing Assets"}
        </button>

        {assets && sections.map(({ key, label }) =>
          assets[key] ? (
            <div key={key} style={{ ...S.card, padding: "20px 22px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <span style={S.label}>{label}</span>
                <CopyBtn text={assets[key]} />
              </div>
              <pre style={{ ...S.mono, fontSize: 11, color: "#cbd5e1", whiteSpace: "pre-wrap", lineHeight: 1.75 }}>{assets[key]}</pre>
            </div>
          ) : null
        )}
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
