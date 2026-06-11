import { Smartphone } from "lucide-react";

const S = {
  page:  { padding: "40px 44px", maxWidth: 900 },
  card:  { background: "#0f1923", border: "1px solid #1a2d44", borderRadius: 12 },
  mono:  { fontFamily: "JetBrains Mono, monospace" },
  label: { fontSize: 10, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "JetBrains Mono, monospace" },
};

export default function ShortsPage() {
  return (
    <div style={S.page}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" }}>Shorts</h1>
        <p style={{ fontSize: 12, color: "#475569", marginTop: 6 }}>Clip-Extraktion und Short Form Produktion</p>
      </div>

      <div style={{ ...S.card, padding: "24px 26px", marginBottom: 14 }}>
        <p style={{ ...S.label, marginBottom: 14 }}>Short Form</p>
        <textarea rows={4} placeholder="Transcript oder Script hier einfügen..."
          style={{ width: "100%", boxSizing: "border-box", background: "#0a1220", border: "1px solid #1a2d44", borderRadius: 8, padding: "10px 14px", color: "#e2e8f0", fontSize: 12, fontFamily: "JetBrains Mono, monospace", resize: "none", outline: "none", marginBottom: 14 }} />
        <div style={{ ...S.card, padding: "12px 16px", background: "#0a1220", border: "1px solid #2a1a3a" }}>
          <p style={{ ...S.mono, fontSize: 10, color: "#7c3aed", marginBottom: 4 }}>Generierte Clips <span style={{ color: "#475569" }}>via Vizard</span></p>
          <div style={{ padding: "10px 12px", borderRadius: 6, background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)" }}>
            <p style={{ ...S.mono, fontSize: 11, color: "#ef4444" }}>Vizard-Kontingent erschöpft (zu wenig Upload-Minuten)</p>
          </div>
          <p style={{ fontSize: 10, color: "#334155", marginTop: 10, lineHeight: 1.6 }}>
            Shortform wird nicht direkt aus dem Dashboard veröffentlicht. Clips herunterladen und über <code style={{ ...S.mono, color: "#a78bfa", fontSize: 9 }}>multi-upload/meta-bulk-upload</code> publishen.
          </p>
        </div>
      </div>

      <div style={{ ...S.card, padding: "16px 20px" }}>
        <p style={{ fontSize: 10, color: "#334155", fontFamily: "JetBrains Mono, monospace" }}>
          Alternativ: <span style={{ color: "#a78bfa" }}>/repurpose-youtube</span> → Short Form Script generieren → manuell aufnehmen
        </p>
      </div>
    </div>
  );
}
