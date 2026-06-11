import { Image, Upload } from "lucide-react";

const S = {
  page:  { padding: "40px 44px", maxWidth: 900 },
  card:  { background: "#0f1923", border: "1px solid #1a2d44", borderRadius: 12 },
  mono:  { fontFamily: "JetBrains Mono, monospace" },
  label: { fontSize: 10, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "JetBrains Mono, monospace" },
};

export default function ThumbnailsPage() {
  return (
    <div style={S.page}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" }}>Thumbnails</h1>
        <p style={{ fontSize: 12, color: "#475569", marginTop: 6 }}>Generate YouTube thumbnail variations with Gemini</p>
      </div>

      <div style={{ ...S.card, padding: "28px 28px", marginBottom: 16 }}>
        <p style={{ ...S.label, marginBottom: 14 }}>Generate Thumbnails</p>

        <div style={{ marginBottom: 16 }}>
          <p style={{ ...S.label, marginBottom: 8 }}>Text Prompt (optional)</p>
          <textarea rows={2} placeholder='Describe the thumbnail concept... e.g., "Claude Code replacing entire dev team, shocked expression, dark background, text: REPLACED"'
            style={{ width: "100%", boxSizing: "border-box", background: "#0a1220", border: "1px solid #1a2d44", borderRadius: 8, padding: "10px 14px", color: "#e2e8f0", fontSize: 12, fontFamily: "JetBrains Mono, monospace", resize: "none", outline: "none" }} />
        </div>

        <div style={{ marginBottom: 20 }}>
          <p style={{ ...S.label, marginBottom: 10 }}>Reference Image (optional)</p>
          <div style={{ height: 80, background: "#0a1220", border: "2px dashed #1a2d44", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, cursor: "pointer" }}>
            <Upload size={14} color="#334155" />
            <span style={{ fontSize: 11, color: "#334155" }}>Drag & drop or click</span>
          </div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <p style={{ ...S.label, marginBottom: 8 }}>Dein Gesicht <span style={{ color: "#7c3aed", fontSize: 9, marginLeft: 6, fontFamily: "JetBrains Mono, monospace" }}>hinterlegt</span></p>
          <p style={{ fontSize: 11, color: "#475569" }}>Wird als exaktes Gesicht in jedes Thumbnail eingebaut (rechte Seite)</p>
          <button style={{ marginTop: 8, fontSize: 11, color: "#7c3aed", background: "none", border: "none", cursor: "pointer", padding: 0, fontFamily: "JetBrains Mono, monospace" }}>
            ↑ Foto ersetzen
          </button>
        </div>

        <div style={{ marginBottom: 20 }}>
          <p style={{ ...S.label, marginBottom: 8 }}>Variations</p>
          <div style={{ display: "flex", gap: 6 }}>
            {[1, 2, 3, 4].map(n => (
              <button key={n} style={{ width: 32, height: 32, borderRadius: 6, border: n === 2 ? "1px solid #7c3aed" : "1px solid #1a2d44", background: n === 2 ? "rgba(124,58,237,0.15)" : "#0a1220", color: n === 2 ? "#a78bfa" : "#475569", fontSize: 12, cursor: "pointer" }}>
                {n}
              </button>
            ))}
          </div>
        </div>

        <div style={{ background: "#0a1220", border: "1px solid #1e3050", borderRadius: 8, padding: "12px 14px", marginBottom: 20 }}>
          <p style={{ fontSize: 10, color: "#334155", fontFamily: "JetBrains Mono, monospace" }}>GEMINI_API_KEY in .env.local eintragen um Thumbnails zu generieren</p>
        </div>

        <button style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, width: "100%", padding: "11px 0", borderRadius: 9, background: "#7c3aed", border: "none", color: "#f1f5f9", fontSize: 13, fontFamily: "JetBrains Mono, monospace", cursor: "pointer", opacity: 0.5 }}>
          <Image size={14} />
          Generate 2 Variations
        </button>
      </div>

      <div style={{ ...S.card, padding: "16px 20px" }}>
        <p style={{ fontSize: 10, color: "#334155", fontFamily: "JetBrains Mono, monospace" }}>
          Alternativ: <span style={{ color: "#a78bfa" }}>/youtube-thumbnail</span> in Claude Code → gibt fertigen Gemini-Prompt aus
        </p>
      </div>
    </div>
  );
}
