"use client";

import { useState } from "react";
import { RefreshCw, Link2, MessageSquare, Camera, Smartphone, Copy, Check } from "lucide-react";

const S = {
  page:  { padding: "40px 44px", maxWidth: 900 } as React.CSSProperties,
  card:  { background: "#0f1923", border: "1px solid #1a2d44", borderRadius: 12 } as React.CSSProperties,
  mono:  { fontFamily: "JetBrains Mono, monospace" } as React.CSSProperties,
  label: { fontSize: 10, color: "#475569", textTransform: "uppercase" as const, letterSpacing: "0.08em", fontFamily: "JetBrains Mono, monospace" } as React.CSSProperties,
  input: { width: "100%", boxSizing: "border-box" as const, background: "#0a1220", border: "1px solid #1a2d44", borderRadius: 8, padding: "10px 14px", color: "#e2e8f0", fontSize: 12, fontFamily: "JetBrains Mono, monospace", outline: "none" } as React.CSSProperties,
  purpleBtn: { display: "flex", alignItems: "center", justifyContent: "center", gap: 8, width: "100%", padding: "11px 0", borderRadius: 9, background: "#7c3aed", border: "none", color: "#f1f5f9", fontSize: 13, fontFamily: "JetBrains Mono, monospace", cursor: "pointer", fontWeight: 500 } as React.CSSProperties,
};

type Platform = "linkedin" | "twitter" | "instagram" | "shortform";
type Result = Partial<Record<Platform, string>>;

const PLATFORMS: { id: Platform; label: string; Icon: React.ElementType }[] = [
  { id: "linkedin",  label: "LinkedIn + slides", Icon: Link2       },
  { id: "twitter",   label: "X / Twitter",       Icon: MessageSquare },
  { id: "instagram", label: "Instagram",          Icon: Camera      },
  { id: "shortform", label: "Short Form",         Icon: Smartphone  },
];

function CopyBtn({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
      style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: "none", cursor: "pointer", padding: 0, color: copied ? "#22c55e" : "#7c3aed", fontFamily: "JetBrains Mono, monospace", fontSize: 10 }}
    >
      {copied ? <Check size={11} /> : <Copy size={11} />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function Spinner() {
  return <span style={{ width: 13, height: 13, border: "2px solid rgba(255,255,255,0.25)", borderTopColor: "#fff", borderRadius: "50%", display: "inline-block", animation: "spin 0.7s linear infinite" }} />;
}

export default function RepurposePage() {
  const [url, setUrl] = useState("");
  const [transcript, setTranscript] = useState("");
  const [platforms, setPlatforms] = useState<Set<Platform>>(new Set(["linkedin", "twitter", "instagram", "shortform"]));
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const toggle = (p: Platform) => setPlatforms(prev => { const n = new Set(prev); n.has(p) ? n.delete(p) : n.add(p); return n; });

  async function run() {
    setLoading(true);
    try {
      const res = await fetch("/api/content/repurpose", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url, transcript, platforms: [...platforms] }) });
      setResult(await res.json());
    } catch { setResult({ linkedin: "API-Fehler. ANTHROPIC_API_KEY_CONTENT prüfen." }); }
    setLoading(false);
  }

  const canRun = url.length > 5 || transcript.length > 50;

  return (
    <div style={S.page}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" }}>Repurpose</h1>
        <p style={{ fontSize: 12, color: "#475569", marginTop: 6 }}>Turn a YouTube video into posts + slides, then publish</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {/* URL */}
        <div style={{ ...S.card, padding: "20px 22px" }}>
          <p style={{ ...S.label, marginBottom: 10 }}>YouTube URL (optional if transcript provided)</p>
          <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#0a1220", border: "1px solid #1a2d44", borderRadius: 8, padding: "9px 14px" }}>
            <span style={{ color: "#ef4444", fontSize: 14 }}>▶</span>
            <input
              type="text" value={url} onChange={e => setUrl(e.target.value)}
              placeholder="https://youtube.com/watch?v=..."
              style={{ flex: 1, background: "none", border: "none", color: "#e2e8f0", fontSize: 12, fontFamily: "JetBrains Mono, monospace", outline: "none" }}
            />
          </div>
        </div>

        {/* Transcript */}
        <div style={{ ...S.card, padding: "20px 22px" }}>
          <p style={{ ...S.label, marginBottom: 10 }}>Transcript (paste directly to skip fetching)</p>
          <textarea
            value={transcript} onChange={e => setTranscript(e.target.value)}
            placeholder="Paste video transcript here..."
            rows={5}
            style={{ ...S.input, resize: "none" }}
          />
          <p style={{ ...S.mono, fontSize: 9, color: "#334155", marginTop: 6 }}>{transcript.length} characters</p>
        </div>

        {/* Platform Selector */}
        <div style={{ ...S.card, padding: "20px 22px" }}>
          <p style={{ ...S.label, marginBottom: 14 }}>Repurpose to</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" as const }}>
            {PLATFORMS.map(({ id, label, Icon }) => {
              const active = platforms.has(id);
              return (
                <button
                  key={id}
                  onClick={() => toggle(id)}
                  style={{ display: "flex", alignItems: "center", gap: 7, padding: "8px 14px", borderRadius: 8, border: `1px solid ${active ? "rgba(124,58,237,0.5)" : "#1a2d44"}`, background: active ? "rgba(124,58,237,0.12)" : "#0a1220", color: active ? "#a78bfa" : "#64748b", fontSize: 12, fontFamily: "JetBrains Mono, monospace", cursor: "pointer" }}
                >
                  <Icon size={13} />
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <button onClick={run} disabled={loading || !canRun} style={{ ...S.purpleBtn, opacity: canRun ? 1 : 0.4 }}>
          {loading && <Spinner />}
          <RefreshCw size={14} />
          {loading ? "Repurposing..." : "Repurpose Video"}
        </button>

        {/* Results */}
        {result && PLATFORMS.filter(p => platforms.has(p.id)).map(({ id, label, Icon }) =>
          result[id] ? (
            <div key={id} style={{ ...S.card, padding: "20px 22px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Icon size={14} color="#7c3aed" />
                  <span style={{ ...S.label }}>{label}</span>
                </div>
                <CopyBtn text={result[id]!} />
              </div>
              <pre style={{ ...S.mono, fontSize: 11, color: "#cbd5e1", whiteSpace: "pre-wrap", lineHeight: 1.75 }}>{result[id]}</pre>
            </div>
          ) : null
        )}
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
