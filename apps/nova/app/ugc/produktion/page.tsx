"use client";

import { useState } from "react";
import { FileText, ScrollText, ShieldCheck, Mic, Clapperboard, CheckCircle2, RotateCcw, Lock } from "lucide-react";
import { S, COLORS, PageHeader, TextField, TextArea, Spinner, OutputBox, Pill, SpinKeyframes } from "@/app/ugc/ui";

type StepId = "brief" | "script" | "approve_script" | "render" | "approve_raw" | "assemble";

const STEPS: { id: StepId; label: string; Icon: React.ElementType; gate?: boolean }[] = [
  { id: "brief",          label: "Brief & Angle",        Icon: FileText },
  { id: "script",         label: "Script + Legal",       Icon: ScrollText },
  { id: "approve_script", label: "Kundenfreigabe",       Icon: ShieldCheck, gate: true },
  { id: "render",         label: "Audio + Avatar (Aurora)", Icon: Mic },
  { id: "approve_raw",    label: "Roh-Freigabe",         Icon: CheckCircle2, gate: true },
  { id: "assemble",       label: "Assembly (B-Roll)",    Icon: Clapperboard },
];

interface Job {
  client: string;
  product: string;
  angle: string;
  ageGroup: string;
  broll: string;
}

interface ScriptOut { script: string; legal: { status: string; note: string }; captions: string[]; }

export default function ProduktionPage() {
  const [step, setStep] = useState<StepId>("brief");
  const [job, setJob] = useState<Job>({ client: "", product: "", angle: "", ageGroup: "25–34", broll: "" });
  const [script, setScript] = useState<ScriptOut | null>(null);
  const [rawUrl, setRawUrl] = useState("");
  const [finalUrl, setFinalUrl] = useState("");

  const idx = STEPS.findIndex(s => s.id === step);
  const statusOf = (id: StepId): "active" | "done" | "pending" => {
    const i = STEPS.findIndex(s => s.id === id);
    return i < idx ? "done" : i === idx ? "active" : "pending";
  };

  return (
    <div style={{ padding: "40px 44px", maxWidth: 900 }}>
      <PageHeader title="Produktion" subtitle="Brief → Script → Freigabe → Render (Aurora) → Roh-Freigabe → B-Roll-Assembly" />

      {/* aktueller Status */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
        <span style={{ ...S.mono, fontSize: 11, color: "#475569" }}>Status:</span>
        <Pill status={
          step === "brief" ? "briefed" :
          step === "script" ? "script_pending" :
          step === "approve_script" ? "script_approved" :
          step === "render" ? "rendering" :
          step === "approve_raw" ? "raw_review" : "assembling"
        } />
      </div>

      {STEPS.map((s, i) => {
        const status = statusOf(s.id);
        return (
          <div key={s.id} style={{ borderRadius: 10, border: `1px solid ${status === "active" ? "rgba(124,58,237,0.3)" : COLORS.border}`, marginBottom: 8, overflow: "hidden" }}>
            <StepRow num={i + 1} label={s.label} Icon={s.Icon} status={status} gate={s.gate} onClick={() => status === "done" && setStep(s.id)} />
            {status === "active" && (
              <div style={{ padding: "20px 20px 24px", borderTop: `1px solid ${COLORS.border}` }}>
                {s.id === "brief" && <BriefStep job={job} setJob={setJob} onNext={() => setStep("script")} />}
                {s.id === "script" && <ScriptStep job={job} onDone={(sc) => { setScript(sc); setStep("approve_script"); }} />}
                {s.id === "approve_script" && script && <ApproveStep title="Kundenfreigabe Script" body={script.script} note="Erst nach Kundenfreigabe wird teurer Render getriggert." onApprove={() => setStep("render")} />}
                {s.id === "render" && script && <RenderStep job={job} script={script} onDone={(url) => { setRawUrl(url); setStep("approve_raw"); }} />}
                {s.id === "approve_raw" && <ApproveStep title="Roh-Freigabe Avatar-Clip" body={rawUrl ? `Roh-Clip: ${rawUrl}` : "Roh-Clip Phase 1 (Keys nötig)."} note="Vor teurer Assembly prüfen: Lippensync, Betonung, Markenname korrekt?" onApprove={() => setStep("assemble")} />}
                {s.id === "assemble" && script && <AssembleStep job={job} rawUrl={rawUrl} script={script} finalUrl={finalUrl} onDone={setFinalUrl} />}
              </div>
            )}
          </div>
        );
      })}

      <SpinKeyframes />
    </div>
  );
}

// ── Step Row ────────────────────────────────────────────────────────────────────

function StepRow({ num, label, Icon, status, gate, onClick }: {
  num: number; label: string; Icon: React.ElementType; status: "active" | "done" | "pending"; gate?: boolean; onClick?: () => void;
}) {
  const bg = status === "active" ? "rgba(124,58,237,0.12)" : "transparent";
  const numBg = status === "done" ? "#7c3aed" : status === "active" ? "rgba(124,58,237,0.25)" : "#0a1220";
  const numColor = status === "done" ? "#fff" : status === "active" ? "#a78bfa" : "#334155";
  const textColor = status === "active" ? "#e2e8f0" : status === "done" ? "#a78bfa" : "#475569";
  return (
    <div onClick={status === "done" ? onClick : undefined} style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "14px 20px", background: bg, cursor: status === "done" ? "pointer" : "default",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 28, height: 28, borderRadius: "50%", background: numBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          {status === "done" ? <span style={{ fontSize: 12, color: "#fff" }}>✓</span> : <span style={{ ...S.mono, fontSize: 11, color: numColor }}>{num}</span>}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Icon size={15} color={textColor} strokeWidth={1.8} />
          <span style={{ fontSize: 13, fontWeight: status === "active" ? 600 : 400, color: textColor }}>{label}</span>
          {gate && <span style={{ display: "inline-flex", alignItems: "center", gap: 4, ...S.mono, fontSize: 9, color: COLORS.amber, background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.25)", padding: "2px 7px", borderRadius: 5 }}><Lock size={9} /> GATE</span>}
        </div>
      </div>
    </div>
  );
}

// ── Step 1: Brief ───────────────────────────────────────────────────────────────

function BriefStep({ job, setJob, onNext }: { job: Job; setJob: (j: Job) => void; onNext: () => void }) {
  const ageGroups = ["18–24", "25–34", "35–44", "45–54"];
  const ok = job.client.trim() && job.product.trim() && job.angle.trim() && job.broll.trim();
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
        <Field label="Kunde"><TextField value={job.client} onChange={v => setJob({ ...job, client: v })} placeholder="GlowSkin DE" /></Field>
        <Field label="Produkt"><TextField value={job.product} onChange={v => setJob({ ...job, product: v })} placeholder="Vitamin-C Serum" /></Field>
      </div>
      <Field label="Angle / Hook (aus Produkte-Brief)"><TextArea value={job.angle} onChange={v => setJob({ ...job, angle: v })} placeholder="Ich hab 3 Seren probiert — dieses eine hat meine Haut wirklich verändert." rows={2} /></Field>
      <div style={{ marginTop: 14 }}>
        <p style={{ ...S.label, marginBottom: 8 }}>Avatar-Altersgruppe</p>
        <div style={{ display: "flex", gap: 8 }}>
          {ageGroups.map(a => (
            <button key={a} onClick={() => setJob({ ...job, ageGroup: a })} style={{ ...S.ghostBtn, flex: 1, justifyContent: "center", ...(job.ageGroup === a ? { borderColor: "rgba(124,58,237,0.4)", color: "#a78bfa", background: "rgba(124,58,237,0.1)" } : {}) }}>{a}</button>
          ))}
        </div>
      </div>
      <div style={{ marginTop: 14 }}>
        <Field label="B-Roll-Assets (Pflicht — Anti-AI-Look)"><TextArea value={job.broll} onChange={v => setJob({ ...job, broll: v })} placeholder="URLs zu Produkt-Clips (Unboxing/Auftragen/Halten)" rows={2} /></Field>
      </div>
      <button onClick={() => ok && onNext()} disabled={!ok} style={{ ...S.purpleBtn, marginTop: 20, opacity: ok ? 1 : 0.4 }}>Script generieren →</button>
    </div>
  );
}

// ── Step 2: Script ──────────────────────────────────────────────────────────────

function ScriptStep({ job, onDone }: { job: Job; onDone: (s: ScriptOut) => void }) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<ScriptOut | null>(null);

  async function gen() {
    setLoading(true);
    try {
      const res = await fetch("/api/ugc/brief", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "script", ...job }),
      });
      const d = await res.json();
      setData(d.error ? { script: d.error, legal: { status: "WARN", note: "API-Fehler" }, captions: [] } : d);
    } catch {
      setData({ script: "Fehler. ANTHROPIC_API_KEY_CONTENT prüfen.", legal: { status: "WARN", note: "" }, captions: [] });
    }
    setLoading(false);
  }

  if (!data) return <button onClick={gen} disabled={loading} style={S.purpleBtn}>{loading && <Spinner />} {loading ? "Generiere Script..." : "Script generieren →"}</button>;

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <span style={S.label}>Legal-Check (UWG)</span>
        <Pill status={data.legal.status} />
        {data.legal.note && <span style={{ fontSize: 11, color: "#475569" }}>{data.legal.note}</span>}
      </div>
      <div style={{ marginBottom: 16 }}><OutputBox maxHeight={320}>{data.script}</OutputBox></div>
      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={gen} disabled={loading} style={S.ghostBtn}><RotateCcw size={12} /> Neu</button>
        <button onClick={() => onDone(data)} disabled={data.legal.status === "BLOCK"} style={{ ...S.purpleBtn, opacity: data.legal.status === "BLOCK" ? 0.4 : 1 }}>
          Zur Kundenfreigabe →
        </button>
      </div>
      {data.legal.status === "BLOCK" && <p style={{ ...S.mono, fontSize: 11, color: COLORS.red, marginTop: 10 }}>BLOCK: Script verstößt gegen Werberecht — neu generieren.</p>}
    </div>
  );
}

// ── Gate Steps ──────────────────────────────────────────────────────────────────

function ApproveStep({ title, body, note, onApprove }: { title: string; body: string; note: string; onApprove: () => void }) {
  const [approved, setApproved] = useState(false);
  return (
    <div>
      <p style={{ ...S.label, marginBottom: 8 }}>{title}</p>
      <div style={{ marginBottom: 12 }}><OutputBox maxHeight={220}>{body}</OutputBox></div>
      <p style={{ ...S.mono, fontSize: 10, color: COLORS.amber, marginBottom: 14 }}>{note}</p>
      <label style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14, cursor: "pointer" }}>
        <input type="checkbox" checked={approved} onChange={e => setApproved(e.target.checked)} style={{ accentColor: "#7c3aed" }} />
        <span style={{ fontSize: 12, color: "#cbd5e1" }}>Kunde hat freigegeben</span>
      </label>
      <button onClick={onApprove} disabled={!approved} style={{ ...S.purpleBtn, opacity: approved ? 1 : 0.4 }}>Freigeben & weiter →</button>
    </div>
  );
}

// ── Step 4: Render (Audio + Avatar) ─────────────────────────────────────────────

function RenderStep({ job, script, onDone }: { job: Job; script: ScriptOut; onDone: (url: string) => void }) {
  const [loading, setLoading] = useState(false);
  const [log, setLog] = useState("");

  async function run() {
    setLoading(true);
    setLog("→ ElevenLabs: emotionale Stimme generieren...\n");
    try {
      const voiceRes = await fetch("/api/ugc/voice", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: script.script }) });
      const v = await voiceRes.json();
      if (v.error) { setLog(l => l + `✖ ${v.error}\n`); setLoading(false); return; }
      setLog(l => l + `✓ Audio: ${v.audioUrl}\n→ Creatify Aurora: Lipsync (audio_url)...\n`);

      const avRes = await fetch("/api/ugc/creatify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "lipsync", audioUrl: v.audioUrl, ageGroup: job.ageGroup }) });
      const a = await avRes.json();
      if (a.error) { setLog(l => l + `✖ ${a.error}\n`); setLoading(false); return; }
      setLog(l => l + `✓ Roh-Avatar: ${a.videoUrl}\n`);
      onDone(a.videoUrl);
    } catch {
      setLog(l => l + "✖ Phase 1: CREATIFY_* / ELEVENLABS_API_KEY nötig.\n");
    }
    setLoading(false);
  }

  return (
    <div>
      <p style={{ ...S.mono, fontSize: 11, color: "#475569", marginBottom: 14, lineHeight: 1.7 }}>
        Kette: Script → ElevenLabs-Stimme → Creatify <span style={{ color: "#a78bfa" }}>Aurora</span> (audio_url-Input). Altersgruppe: {job.ageGroup}.
      </p>
      <button onClick={run} disabled={loading} style={S.purpleBtn}>{loading && <Spinner />} {loading ? "Rendere..." : "Audio + Avatar rendern →"}</button>
      {log && <div style={{ marginTop: 14 }}><OutputBox maxHeight={180}>{log}</OutputBox></div>}
    </div>
  );
}

// ── Step 6: Assembly ────────────────────────────────────────────────────────────

function AssembleStep({ job, rawUrl, script, finalUrl, onDone }: { job: Job; rawUrl: string; script: ScriptOut; finalUrl: string; onDone: (u: string) => void }) {
  const [loading, setLoading] = useState(false);
  const [log, setLog] = useState("");

  async function run() {
    setLoading(true);
    setLog("→ Remotion: B-Roll-Overlay + Captions + Brand...\n");
    try {
      const res = await fetch("/api/ugc/assemble", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ avatarVideoUrl: rawUrl, broll: job.broll, captions: script.captions, brand: job.client }),
      });
      const d = await res.json();
      if (d.error) { setLog(l => l + `✖ ${d.error}\n`); setLoading(false); return; }
      setLog(l => l + `✓ Finales 9:16: ${d.finalUrl}\n`);
      onDone(d.finalUrl);
    } catch {
      setLog(l => l + "✖ Phase 1: Remotion-Render (lokal/Lambda) nötig.\n");
    }
    setLoading(false);
  }

  if (finalUrl) {
    return (
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <CheckCircle2 size={16} color={COLORS.green} />
          <span style={{ fontSize: 13, color: "#e2e8f0", fontWeight: 600 }}>Fertig — finales Video</span>
        </div>
        <OutputBox>{finalUrl}</OutputBox>
        <p style={{ ...S.mono, fontSize: 11, color: "#475569", marginTop: 12 }}>→ Ins Portfolio aufnehmen & an Kunde ausliefern.</p>
      </div>
    );
  }

  return (
    <div>
      <p style={{ ...S.mono, fontSize: 11, color: "#475569", marginBottom: 14 }}>B-Roll legt sich bildschirmfüllend über den Avatar (Audio läuft weiter) → echtes UGC-Gefühl.</p>
      <button onClick={run} disabled={loading} style={S.purpleBtn}>{loading && <Spinner />} {loading ? "Assembliere..." : "Finales Video bauen →"}</button>
      {log && <div style={{ marginTop: 14 }}><OutputBox maxHeight={160}>{log}</OutputBox></div>}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p style={{ ...S.label, marginBottom: 6 }}>{label}</p>
      {children}
    </div>
  );
}
