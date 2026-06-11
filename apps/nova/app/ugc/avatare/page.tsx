"use client";

import { useState } from "react";
import { RefreshCw, UserSquare, Mic } from "lucide-react";
import { S, COLORS, PageHeader, Spinner, SpinKeyframes } from "@/app/ugc/ui";

interface Persona {
  name: string;
  ageGroup: string;
  look: string;
  tone: string;
  avatarId: string;   // Creatify
  voiceId: string;    // ElevenLabs
}

// Seed-Personas (verschiedene Altersgruppen). IDs werden via "Sync" mit echten Creatify-Avataren ersetzt.
const SEED: Persona[] = [
  { name: "Lena",   ageGroup: "18–24", look: "Gen-Z, casual, Schlafzimmer-Setting", tone: "enthusiastisch, schnell", avatarId: "—", voiceId: "—" },
  { name: "Jonas",  ageGroup: "25–34", look: "Young Pro, Tech-affin, Home-Office",  tone: "sachlich, überzeugt",   avatarId: "—", voiceId: "—" },
  { name: "Sandra", ageGroup: "35–44", look: "Mama, warm, Küche/Wohnzimmer",        tone: "vertrauensvoll, nahbar", avatarId: "—", voiceId: "—" },
  { name: "Michael",ageGroup: "45–54", look: "Seriös, erfahren, Büro",              tone: "ruhig, autoritativ",     avatarId: "—", voiceId: "—" },
];

export default function AvatarePage() {
  const [loading, setLoading] = useState(false);
  const [synced, setSynced] = useState<{ id: string; name: string }[] | null>(null);
  const [err, setErr] = useState("");

  async function sync() {
    setLoading(true);
    setErr("");
    try {
      const res = await fetch("/api/ugc/creatify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "list-personas" }),
      });
      const d = await res.json();
      if (d.error) { setErr(d.error); setSynced(null); }
      else setSynced(d.personas || []);
    } catch {
      setErr("Creatify nicht erreichbar. CREATIFY_API_ID / CREATIFY_API_KEY setzen (Phase 1).");
    }
    setLoading(false);
  }

  return (
    <div style={{ padding: "40px 44px", maxWidth: 1080 }}>
      <PageHeader
        title="Avatare"
        subtitle="Erfundene Personas über alle Altersgruppen — gemappt auf Creatify-Avatar + ElevenLabs-Stimme"
        right={
          <button onClick={sync} disabled={loading} style={S.purpleBtn}>
            {loading ? <Spinner /> : <RefreshCw size={12} />} {loading ? "Sync..." : "Creatify synchronisieren"}
          </button>
        }
      />

      {err && (
        <div style={{ ...S.card, padding: "14px 18px", marginBottom: 20, borderColor: "rgba(245,158,11,0.3)", background: "rgba(245,158,11,0.07)" }}>
          <p style={{ ...S.mono, fontSize: 11, color: COLORS.amber }}>{err}</p>
        </div>
      )}

      {synced && (
        <div style={{ ...S.card, padding: "16px 18px", marginBottom: 20 }}>
          <p style={{ ...S.label, marginBottom: 8 }}>{synced.length} Creatify-Avatare verfügbar</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {synced.map(p => (
              <span key={p.id} style={{ ...S.mono, fontSize: 10, color: "#94a3b8", background: COLORS.input, border: `1px solid ${COLORS.border}`, padding: "4px 9px", borderRadius: 6 }}>
                {p.name} <span style={{ color: "#334155" }}>· {p.id.slice(0, 8)}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      <p style={{ ...S.label, marginBottom: 12 }}>Persona-Bibliothek</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
        {SEED.map(p => (
          <div key={p.name} style={{ ...S.card, padding: "18px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: "rgba(124,58,237,0.14)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <UserSquare size={18} color="#a78bfa" />
                </div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0" }}>{p.name}</p>
                  <span style={{ ...S.mono, fontSize: 10, color: "#a78bfa" }}>{p.ageGroup}</span>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Row label="Look" value={p.look} />
              <Row label="Tonalität" value={p.tone} />
              <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                <Tag icon={<UserSquare size={10} />} label={`Creatify: ${p.avatarId}`} />
                <Tag icon={<Mic size={10} />} label={`Voice: ${p.voiceId}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <p style={{ ...S.mono, fontSize: 11, color: "#475569", marginTop: 20, lineHeight: 1.7 }}>
        Phase 1: Nach „Synchronisieren" jeder Persona eine echte Creatify-`avatar_id` + ElevenLabs-`voice_id` zuweisen.
        Aurora-Modell nutzen (Audio-Input) für natürlichste Lippensync.
      </p>

      <SpinKeyframes />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p style={{ ...S.label, marginBottom: 2 }}>{label}</p>
      <p style={{ fontSize: 12, color: "#cbd5e1" }}>{value}</p>
    </div>
  );
}

function Tag({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, ...S.mono, fontSize: 10, color: "#64748b", background: COLORS.input, border: `1px solid ${COLORS.border}`, padding: "4px 8px", borderRadius: 6 }}>
      {icon} {label}
    </span>
  );
}
