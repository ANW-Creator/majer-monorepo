import { Newspaper, ExternalLink } from "lucide-react";

const S = {
  page:  { padding: "40px 44px", maxWidth: 900 },
  card:  { background: "#0f1923", border: "1px solid #1a2d44", borderRadius: 12 },
  mono:  { fontFamily: "JetBrains Mono, monospace" },
  label: { fontSize: 10, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "JetBrains Mono, monospace" },
};

const mockNews = [
  { source: "Anthropic Blog",      title: "Claude Sonnet 4.6 — Bigger Context, Better Reasoning", date: "2026-06-05", tag: "AI" },
  { source: "The Verge",           title: "OpenAI introduces new voice mode for ChatGPT",          date: "2026-06-05", tag: "AI" },
  { source: "YouTube Creator Blog",title: "New monetization thresholds for Shorts announced",       date: "2026-06-04", tag: "YouTube" },
  { source: "TechCrunch",          title: "n8n raises $50M Series B to expand AI workflow platform",date: "2026-06-03", tag: "Tools" },
  { source: "Marketing Week",      title: "Short-form video drives 3x engagement vs long-form 2026",date: "2026-06-02", tag: "Content" },
];

export default function AiNewsPage() {
  return (
    <div style={S.page}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" }}>AI News</h1>
        <p style={{ fontSize: 12, color: "#475569", marginTop: 6 }}>Branchentrends für deine Content-Nische</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
        {mockNews.map((n, i) => (
          <div key={i} style={{ ...S.card, padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <span style={{ ...S.mono, fontSize: 9, color: "#7c3aed", background: "rgba(124,58,237,0.1)", padding: "2px 7px", borderRadius: 4 }}>{n.tag}</span>
                <span style={{ ...S.mono, fontSize: 9, color: "#334155" }}>{n.source}</span>
                <span style={{ ...S.mono, fontSize: 9, color: "#1e3050" }}>· {n.date}</span>
              </div>
              <p style={{ fontSize: 13, color: "#e2e8f0", lineHeight: 1.4 }}>{n.title}</p>
            </div>
            <ExternalLink size={12} color="#334155" style={{ flexShrink: 0 }} />
          </div>
        ))}
      </div>

      <div style={{ ...S.card, padding: "14px 18px" }}>
        <p style={{ ...S.mono, fontSize: 10, color: "#334155" }}>RSS-Feed Integration → Live-News aus deinen Quellen. Demo-Daten oben.</p>
      </div>
    </div>
  );
}
