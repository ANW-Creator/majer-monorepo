import { Lightbulb, TrendingUp, Play } from "lucide-react";
import Link from "next/link";

const S = {
  page:  { padding: "40px 44px", maxWidth: 900 },
  card:  { background: "#0f1923", border: "1px solid #1a2d44", borderRadius: 12 },
  mono:  { fontFamily: "JetBrains Mono, monospace" },
  label: { fontSize: 10, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "JetBrains Mono, monospace" },
};

const mockOutliers = [
  { title: "Claude just got another Superpower", channel: "Rourke Heath", views: "888.450", score: "24.6", date: "2026-04-21" },
  { title: "Why devs are OBSESSED with Claude Code", channel: "Alberta Tech", views: "109.857", score: "11.4", date: "2026-04-19" },
  { title: "32 Tricks to Level Up Claude Code in 16 Mins", channel: "Nate Herk", views: "223.366", score: "6.2", date: "2026-04" },
  { title: "How Claude Code Works", channel: "Claude", views: "153.066", score: "4.2", date: "2026-05-14" },
  { title: "Cómo Utilizar Claude Para Principiantes", channel: "Adrian Saenz", views: "132.810", score: "3.7", date: "2026-05-07" },
];

export default function IdeationPage() {
  return (
    <div style={S.page}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" }}>Ideation</h1>
        <p style={{ fontSize: 12, color: "#475569", marginTop: 6 }}>Outlier-Videos aus Konkurrenz-Nischen · youtube-outlier-channel-analyzer</p>
      </div>

      {/* API Notice */}
      <div style={{ ...S.card, padding: "16px 20px", marginBottom: 20, display: "flex", alignItems: "center", gap: 12, background: "rgba(124,58,237,0.06)", border: "1px solid rgba(124,58,237,0.2)" }}>
        <Lightbulb size={14} color="#a78bfa" strokeWidth={2} />
        <span style={{ fontSize: 11, color: "#94a3b8" }}>
          Füge <code style={{ ...S.mono, color: "#a78bfa", fontSize: 10, background: "#0a1220", padding: "1px 5px", borderRadius: 4 }}>YOUTUBE_API_KEY</code> in .env.local ein für Live-Daten. Darunter: Demo-Daten.
        </span>
      </div>

      {/* Mock Outlier List */}
      <div style={{ ...S.card, padding: "20px 22px", marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 18 }}>
          <TrendingUp size={13} color="#7c3aed" strokeWidth={2} />
          <span style={{ ...S.label }}>Outlier-Score · Nische: KI / Claude Code (Demo)</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {mockOutliers.map((v, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: i < mockOutliers.length - 1 ? "1px solid #182030" : "none" }}>
              <div style={{ display: "flex", gap: 14, alignItems: "flex-start", flex: 1, minWidth: 0 }}>
                <div style={{ width: 44, height: 32, borderRadius: 5, background: "#0a1220", border: "1px solid #1a2d44", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Play size={14} color="#334155" />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={{ fontSize: 12, color: "#e2e8f0", fontWeight: 500, marginBottom: 3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 420 }}>{v.title}</p>
                  <p style={{ ...S.mono, fontSize: 10, color: "#475569" }}>{v.channel} · {v.views} views · {v.date}</p>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14, flexShrink: 0, marginLeft: 20 }}>
                <span style={{ ...S.mono, fontSize: 11, fontWeight: 700, color: parseFloat(v.score) >= 10 ? "#22c55e" : parseFloat(v.score) >= 5 ? "#f59e0b" : "#a78bfa", background: "rgba(124,58,237,0.1)", padding: "2px 8px", borderRadius: 5 }}>
                  {v.score}x
                </span>
                <button style={{ ...S.mono, fontSize: 10, color: "#7c3aed", background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.2)", borderRadius: 6, padding: "4px 10px", cursor: "pointer" }}>
                  Als Idee speichern
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Start */}
      <div style={{ ...S.card, padding: "16px 20px" }}>
        <p style={{ ...S.label, marginBottom: 10 }}>Quick-Start via Claude Code</p>
        <code style={{ ...S.mono, fontSize: 11, color: "#a78bfa", display: "block" }}>/youtube-outlier → KI Automation Nische → letzte 30 Tage</code>
        <Link href="/content-studio/video-creation" style={{ display: "inline-block", marginTop: 12, ...S.mono, fontSize: 10, color: "#7c3aed", textDecoration: "none" }}>
          → Video erstellen aus Idee
        </Link>
      </div>
    </div>
  );
}
