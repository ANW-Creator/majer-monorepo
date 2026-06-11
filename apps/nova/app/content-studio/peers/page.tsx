import { Users, ExternalLink } from "lucide-react";

const S = {
  page:  { padding: "40px 44px", maxWidth: 900 },
  card:  { background: "#0f1923", border: "1px solid #1a2d44", borderRadius: 12 },
  mono:  { fontFamily: "JetBrains Mono, monospace" },
  label: { fontSize: 10, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "JetBrains Mono, monospace" },
};

const peers = [
  { name: "Tim Danilov Biz",  handle: "@timdanilovhi", subs: "16.8K", videos: ["How We Made $148,467 From YouTube AGAIN","Every Level Of Niche Bending Explained Like You're 5"] },
  { name: "Rourke Heath",     handle: "@RourkeHeath",  subs: "—",     videos: ["Luma Agent can complete wh...","How to Make Cinematic AI Videos with Magnific"] },
  { name: "Enrique Marq",     handle: "@enriquemarq-0", subs: "2.3K", videos: ["One workflow. 9 platforms. Claude Code + Zernio.","HyperFrames: HeyGen's framework"] },
  { name: "Brendan Jowett",   handle: "@brendanautomation", subs: "40K", videos: ["How To Run Claude Code For FREE","Master LiveKit Voice Agents in 10 Minutes"] },
];

export default function PeersPage() {
  return (
    <div style={S.page}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" }}>Peers</h1>
        <p style={{ fontSize: 12, color: "#475569", marginTop: 6 }}>YouTube channels in your space</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {peers.map((p, i) => (
          <div key={i} style={{ ...S.card, padding: "20px 22px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#0a1220", border: "1px solid #1a2d44", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Users size={14} color="#334155" />
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>{p.name}</p>
                  <p style={{ ...S.mono, fontSize: 10, color: "#475569" }}>{p.handle}</p>
                </div>
              </div>
              <span style={{ ...S.mono, fontSize: 11, color: "#7c3aed" }}>{p.subs}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {p.videos.map((v, j) => (
                <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <span style={{ color: "#334155", fontSize: 10, marginTop: 1 }}>▷</span>
                  <p style={{ fontSize: 11, color: "#94a3b8", lineHeight: 1.4, flex: 1 }}>{v}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ ...S.card, padding: "14px 18px", marginTop: 14 }}>
        <p style={{ ...S.mono, fontSize: 10, color: "#334155" }}>YOUTUBE_API_KEY → Live-Daten aus deiner Nische. Demo-Daten oben.</p>
      </div>
    </div>
  );
}
