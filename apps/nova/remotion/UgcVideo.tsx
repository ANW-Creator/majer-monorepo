import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";

export interface UgcVideoProps {
  avatarVideoUrl: string;   // Creatify Aurora Roh-Clip (liefert das Audio-Bett)
  brollClips: string[];     // echte Produkt-Clips → bildschirmfüllender Overlay
  captions: string[];       // On-Screen-Untertitel-Phrasen
  brand: string;            // Brand-Name für Endcard
  durationInFrames: number;
}

const PURPLE = "#7c3aed";

// ── Captions: eine Phrase nach der anderen, unten, mit Fade ──────────────────────
function Captions({ captions }: { captions: string[] }) {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  if (captions.length === 0) return null;

  const per = durationInFrames / captions.length;
  const idx = Math.min(captions.length - 1, Math.floor(frame / per));
  const local = frame - idx * per;
  const opacity = interpolate(local, [0, 6, per - 6, per], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 320 }}>
      <div style={{ opacity, maxWidth: 900, textAlign: "center" }}>
        <span style={{
          background: "rgba(0,0,0,0.55)", color: "#fff", fontWeight: 800,
          fontSize: 58, lineHeight: 1.2, padding: "10px 22px", borderRadius: 14,
          boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone",
          fontFamily: "Inter, system-ui, sans-serif",
        }}>
          {captions[idx]}
        </span>
      </div>
    </AbsoluteFill>
  );
}

// ── B-Roll-Overlay: füllt mittleres Drittel bildschirmfüllend über den Avatar ────
function Broll({ clips, total }: { clips: string[]; total: number }) {
  if (clips.length === 0) return null;
  const start = Math.floor(total * 0.28);
  const end = Math.floor(total * 0.82);
  const span = end - start;
  const each = Math.floor(span / clips.length);

  return (
    <>
      {clips.map((url, i) => (
        <Sequence key={i} from={start + i * each} durationInFrames={each}>
          <AbsoluteFill>
            <OffthreadVideo src={url} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </AbsoluteFill>
        </Sequence>
      ))}
    </>
  );
}

// ── Brand-Endcard (letzte ~1.5s) ─────────────────────────────────────────────────
function EndCard({ brand, total }: { brand: string; total: number }) {
  const start = Math.max(0, total - 45);
  return (
    <Sequence from={start} durationInFrames={total - start}>
      <AbsoluteFill style={{ background: "rgba(8,14,23,0.92)", justifyContent: "center", alignItems: "center", gap: 24 }}>
        <div style={{ width: 90, height: 90, borderRadius: 22, background: PURPLE, display: "flex", justifyContent: "center", alignItems: "center" }}>
          <span style={{ color: "#fff", fontSize: 48 }}>◆</span>
        </div>
        <span style={{ color: "#fff", fontSize: 56, fontWeight: 800, fontFamily: "Inter, system-ui, sans-serif" }}>{brand}</span>
        <span style={{ color: "#a78bfa", fontSize: 34, fontFamily: "Inter, system-ui, sans-serif" }}>Jetzt entdecken →</span>
      </AbsoluteFill>
    </Sequence>
  );
}

export const UgcVideo: React.FC<UgcVideoProps> = ({ avatarVideoUrl, brollClips, captions, brand, durationInFrames }) => {
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {/* Avatar-Bett (liefert Audio) */}
      {avatarVideoUrl && (
        <OffthreadVideo src={avatarVideoUrl} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      )}

      {/* Echte Produkt-B-Roll bildschirmfüllend drüber */}
      <Broll clips={brollClips} total={durationInFrames} />

      {/* Untertitel */}
      <Captions captions={captions} />

      {/* Brand-Endcard */}
      <EndCard brand={brand} total={durationInFrames} />

      {/* AI-Transparenz-Hinweis (Plattform-Compliance) */}
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "flex-end", padding: 24 }}>
        <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 20, fontFamily: "Inter, system-ui, sans-serif" }}>
          AI-generated creator
        </span>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
