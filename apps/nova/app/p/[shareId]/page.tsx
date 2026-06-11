import path from "path";
import { readdir, readFile } from "fs/promises";

// Öffentlicher Verkaufs-Showcase. Kein Backend/Monorepo sichtbar. Link geht an Leads.
const PORTFOLIO_DIR = "/Users/heinrich/Documents/JarvisVault/UGC/Portfolio";

interface Item { title: string; niche: string; videoUrl: string; }

async function loadItems(): Promise<Item[]> {
  try {
    const files = await readdir(PORTFOLIO_DIR);
    const items: Item[] = [];
    for (const f of files.filter(x => x.endsWith(".md"))) {
      const raw = await readFile(path.join(PORTFOLIO_DIR, f), "utf-8");
      const niche = /niche:\s*(.+)/.exec(raw)?.[1]?.trim() || "UGC";
      const videoUrl = /final_output_url:\s*(.+)/.exec(raw)?.[1]?.trim() || "";
      const title = /#\s*(.+)/.exec(raw)?.[1]?.trim() || f.replace(".md", "");
      if (videoUrl) items.push({ title, niche, videoUrl });
    }
    return items;
  } catch {
    return [];
  }
}

export default async function PublicPortfolio({ params }: { params: Promise<{ shareId: string }> }) {
  await params; // shareId = obskurer Link-Token (Zugriffskontrolle Phase 1)
  const items = await loadItems();

  return (
    <div style={{ minHeight: "100vh", background: "#080e17", color: "#e2e8f0", fontFamily: "Inter, system-ui, sans-serif" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "64px 32px" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <div style={{ width: 40, height: 40, borderRadius: 11, background: "#7c3aed", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 22, color: "#fff" }}>◆</span>
          </div>
          <span style={{ fontSize: 22, fontWeight: 800 }}>UGC Studio</span>
        </div>
        <h1 style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-0.03em", margin: "12px 0 10px" }}>
          Performance-Ads durch synthetische Creator
        </h1>
        <p style={{ fontSize: 17, color: "#94a3b8", maxWidth: 720, lineHeight: 1.6 }}>
          Authentische UGC-Videos für TikTok Shops & DTC-Brands — über alle Altersgruppen, in Tagen statt Wochen,
          unendliche Varianten, exakte Skripttreue.
        </p>

        {/* Grid */}
        {items.length === 0 ? (
          <div style={{ marginTop: 48, padding: "64px 32px", textAlign: "center", border: "1px solid #1a2d44", borderRadius: 16, background: "#0f1923" }}>
            <p style={{ color: "#475569", fontSize: 15 }}>Showcase wird gerade bestückt — beste Beispiele folgen in Kürze.</p>
          </div>
        ) : (
          <div style={{ marginTop: 48, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 20 }}>
            {items.map((it, i) => (
              <div key={i} style={{ borderRadius: 16, overflow: "hidden", background: "#0f1923", border: "1px solid #1a2d44" }}>
                <video src={it.videoUrl} controls playsInline style={{ width: "100%", aspectRatio: "9 / 16", objectFit: "cover", display: "block", background: "#000" }} />
                <div style={{ padding: "12px 14px" }}>
                  <p style={{ fontSize: 14, fontWeight: 600 }}>{it.title}</p>
                  <span style={{ fontSize: 11, color: "#a78bfa", textTransform: "uppercase", letterSpacing: "0.06em" }}>{it.niche}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer — AI-Transparenz (Plattform-Compliance + ehrliche Positionierung) */}
        <p style={{ marginTop: 64, fontSize: 12, color: "#334155", borderTop: "1px solid #1a2d44", paddingTop: 20 }}>
          Alle Creator in diesem Showcase sind AI-generierte synthetische Darsteller. Kennzeichnung gemäß Plattform-Richtlinien.
        </p>
      </div>
    </div>
  );
}
