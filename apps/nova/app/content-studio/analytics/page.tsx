import { BarChart3, Users, Eye, Clock } from "lucide-react";

const S = {
  page:  { padding: "40px 44px", maxWidth: 900 },
  card:  { background: "#0f1923", border: "1px solid #1a2d44", borderRadius: 12 },
  mono:  { fontFamily: "JetBrains Mono, monospace" },
  label: { fontSize: 10, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "JetBrains Mono, monospace" },
};

const kpis = [
  { label: "Subscribers", value: "—", Icon: Users },
  { label: "Total Views",  value: "—", Icon: Eye   },
  { label: "Videos",       value: "0", Icon: BarChart3 },
];

const mockVideos = [
  "Thumbnail Formate d...",
  "KOMPLETTER KURS: So schre...",
  "So lässt du den neuen Yo...",
  "So wächst dein YouTube Ka...",
  "1500 hochqualifizierte Ab...",
];

export default function AnalyticsPage() {
  return (
    <div style={S.page}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" }}>Analytics</h1>
        <p style={{ fontSize: 12, color: "#475569", marginTop: 6 }}>YouTube channel performance</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 20 }}>
        {kpis.map(({ label, value, Icon }) => (
          <div key={label} style={{ ...S.card, padding: "20px 22px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={S.label}>{label}</span>
              <Icon size={15} color="#1e3050" strokeWidth={1.5} />
            </div>
            <p style={{ fontSize: 36, fontWeight: 700, color: "#e2e8f0", letterSpacing: "-0.03em", lineHeight: 1 }}>{value}</p>
          </div>
        ))}
      </div>

      <div style={{ ...S.card, padding: "22px 24px", marginBottom: 14 }}>
        <p style={{ ...S.label, marginBottom: 18 }}>Recent Video Views</p>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 100 }}>
          {[4, 6, 5, 7, 30, 8, 60, 100, 40].map((h, i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
              <div style={{ background: i >= 7 ? "#7c3aed" : "#1a2d44", borderRadius: 3, height: `${h}%`, minHeight: 3 }} />
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 8, overflow: "hidden" }}>
          {mockVideos.map((v, i) => (
            <span key={i} style={{ ...S.mono, fontSize: 8, color: "#334155", flex: 1, textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap" }}>{v}</span>
          ))}
        </div>
      </div>

      <div style={{ ...S.card, padding: "16px 20px" }}>
        <p style={{ fontSize: 11, color: "#334155", ...S.mono }}>YouTube API verbinden für Live-Daten: YOUTUBE_API_KEY in .env.local eintragen.</p>
      </div>
    </div>
  );
}
