"use client";

import { useState } from "react";
import { ChevronRight, RotateCcw, Search, FileText, Shield, Type } from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────────────────

type HookType = "pattern-interrupt" | "bold-claim" | "story" | "question";
type Step = "setup" | "research" | "script" | "legal" | "titles";

interface Project {
  topic: string;
  hookType: HookType;
  length: number;
  coreMessage: string;
  energy: number;
}

// ── Tokens ────────────────────────────────────────────────────────────────────

const S = {
  card: { background: "#0f1923", border: "1px solid #1a2d44", borderRadius: 12 } as React.CSSProperties,
  mono: { fontFamily: "JetBrains Mono, monospace" } as React.CSSProperties,
  label: { fontSize: 10, color: "#475569", textTransform: "uppercase" as const, letterSpacing: "0.08em", fontFamily: "JetBrains Mono, monospace" } as React.CSSProperties,
  purpleBtn: {
    display: "inline-flex", alignItems: "center", gap: 8, padding: "9px 18px",
    borderRadius: 8, background: "#7c3aed", border: "none", color: "#f1f5f9",
    fontSize: 12, fontFamily: "JetBrains Mono, monospace", cursor: "pointer",
    fontWeight: 500, transition: "background 0.15s",
  } as React.CSSProperties,
  ghostBtn: {
    display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px",
    borderRadius: 8, background: "transparent", border: "1px solid #1a2d44",
    color: "#64748b", fontSize: 12, fontFamily: "JetBrains Mono, monospace",
    cursor: "pointer", fontWeight: 400, transition: "all 0.15s",
  } as React.CSSProperties,
};

function Input({ value, onChange, placeholder, rows = 2 }: {
  value: string; onChange: (v: string) => void; placeholder: string; rows?: number;
}) {
  return (
    <textarea
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      style={{
        width: "100%", boxSizing: "border-box",
        background: "#0a1220", border: "1px solid #1a2d44", borderRadius: 8,
        padding: "10px 14px", color: "#e2e8f0", fontSize: 12,
        fontFamily: "JetBrains Mono, monospace", resize: "none",
        outline: "none", lineHeight: 1.6,
      }}
    />
  );
}

function Spinner() {
  return (
    <span style={{
      width: 12, height: 12, border: "2px solid rgba(255,255,255,0.3)",
      borderTopColor: "#fff", borderRadius: "50%",
      display: "inline-block", animation: "spin 0.7s linear infinite",
    }} />
  );
}

// ── Step Header ───────────────────────────────────────────────────────────────

function StepRow({
  num, label, Icon, status, onClick,
}: {
  num: number; label: string; Icon: React.ElementType;
  status: "active" | "done" | "pending"; onClick?: () => void;
}) {
  const bg = status === "active" ? "rgba(124,58,237,0.12)" : "transparent";
  const borderColor = status === "active" ? "rgba(124,58,237,0.4)" : "#1a2d44";
  const numBg = status === "done" ? "#7c3aed" : status === "active" ? "rgba(124,58,237,0.25)" : "#0a1220";
  const numColor = status === "done" ? "#fff" : status === "active" ? "#a78bfa" : "#334155";
  const textColor = status === "active" ? "#e2e8f0" : status === "done" ? "#a78bfa" : "#475569";

  return (
    <div
      onClick={status === "done" ? onClick : undefined}
      style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "14px 20px", borderRadius: 10,
        background: bg, border: `1px solid ${borderColor}`,
        cursor: status === "done" ? "pointer" : "default",
        marginBottom: status === "active" ? 0 : 8,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{
          width: 28, height: 28, borderRadius: "50%",
          background: numBg, display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
        }}>
          {status === "done"
            ? <span style={{ fontSize: 12, color: "#fff" }}>✓</span>
            : <span style={{ fontSize: 11, color: numColor, ...S.mono }}>{num}</span>
          }
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Icon size={15} color={textColor} strokeWidth={1.8} />
          <span style={{ fontSize: 13, fontWeight: status === "active" ? 600 : 400, color: textColor }}>
            {label}
          </span>
        </div>
      </div>
      {status === "done" && (
        <span style={{ ...S.mono, fontSize: 10, color: "#475569" }}>Ready →</span>
      )}
    </div>
  );
}

// ── Step 1: Setup ─────────────────────────────────────────────────────────────

function SetupStep({ onNext }: { onNext: (p: Project) => void }) {
  const [p, setP] = useState<Project>({ topic: "", hookType: "pattern-interrupt", length: 12, coreMessage: "", energy: 7 });
  const hooks: { v: HookType; l: string; ex: string }[] = [
    { v: "pattern-interrupt", l: "Pattern Interrupt", ex: "Vor 3 Monaten brauchte ich 4 Stunden für X. Heute 12 Min." },
    { v: "bold-claim",        l: "Bold Claim",        ex: "Jeder erklärt dir X falsch. Ich zeig dir das komplette Setup." },
    { v: "story",             l: "Story",             ex: "Ich saß an einem Sonntag und erledigte X manuell. Wieder." },
    { v: "question",          l: "Question",          ex: "Was wäre, wenn du nach jedem Video nicht mehr 4h brauchst?" },
  ];
  const ok = p.topic.trim().length > 10 && p.coreMessage.trim().length > 5;

  return (
    <div style={{ padding: "20px 20px 24px", borderTop: "1px solid #1a2d44" }}>
      {/* Topic */}
      <div style={{ marginBottom: 20 }}>
        <p style={{ ...S.label, marginBottom: 8 }}>Video Topic / Idea</p>
        <Input
          value={p.topic}
          onChange={v => setP(prev => ({ ...prev, topic: v }))}
          placeholder="Drop your video idea here... z.B. 'Wie ich Claude Code als Content-Betriebssystem nutze'"
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Hook Types */}
        <div>
          <p style={{ ...S.label, marginBottom: 10 }}>Content Pillar / Hook-Typ</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {hooks.map(h => (
              <button
                key={h.v}
                onClick={() => setP(prev => ({ ...prev, hookType: h.v }))}
                style={{
                  textAlign: "left", padding: "10px 14px", borderRadius: 8,
                  background: p.hookType === h.v ? "rgba(124,58,237,0.14)" : "#0a1220",
                  border: `1px solid ${p.hookType === h.v ? "rgba(124,58,237,0.4)" : "#1a2d44"}`,
                  cursor: "pointer",
                }}
              >
                <span style={{ ...S.mono, fontSize: 11, color: p.hookType === h.v ? "#a78bfa" : "#64748b", display: "block", marginBottom: 2 }}>
                  {h.l}
                </span>
                <span style={{ fontSize: 10, color: "#334155" }}>{h.ex}</span>
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Length */}
          <div>
            <p style={{ ...S.label, marginBottom: 8 }}>Target Length (Minuten)</p>
            <input
              type="number" min={5} max={30} value={p.length}
              onChange={e => setP(prev => ({ ...prev, length: +e.target.value }))}
              style={{ width: "100%", boxSizing: "border-box", background: "#0a1220", border: "1px solid #1a2d44", borderRadius: 8, padding: "9px 14px", color: "#e2e8f0", fontSize: 13, ...S.mono, outline: "none" }}
            />
          </div>
          {/* Core Message */}
          <div>
            <p style={{ ...S.label, marginBottom: 8 }}>Kern-Aussage</p>
            <Input
              value={p.coreMessage}
              onChange={v => setP(prev => ({ ...prev, coreMessage: v }))}
              placeholder="Was soll der Zuschauer eine Sache mitnehmen?"
              rows={3}
            />
          </div>
          {/* Energy */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <p style={S.label}>Energie heute</p>
              <span style={{ ...S.mono, fontSize: 13, color: p.energy <= 4 ? "#f59e0b" : p.energy <= 6 ? "#94a3b8" : "#22c55e", fontWeight: 700 }}>{p.energy}/10</span>
            </div>
            <input
              type="range" min={1} max={10} value={p.energy}
              onChange={e => setP(prev => ({ ...prev, energy: +e.target.value }))}
              style={{ width: "100%", accentColor: "#7c3aed" }}
            />
            {p.energy <= 4 && (
              <p style={{ ...S.mono, fontSize: 10, color: "#f59e0b", marginTop: 6 }}>
                Trading-Tag? Bleib bei Fakten. Kein emotionaler Content.
              </p>
            )}
          </div>
        </div>
      </div>

      <button
        onClick={() => ok && onNext(p)}
        disabled={!ok}
        style={{ ...S.purpleBtn, marginTop: 24, opacity: ok ? 1 : 0.4 }}
      >
        + Create Video Project
      </button>
    </div>
  );
}

// ── Step 2: Research ──────────────────────────────────────────────────────────

function ResearchStep({ project, onNext }: { project: Project; onNext: (r: string) => void }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  async function run() {
    setLoading(true);
    try {
      const res = await fetch("/api/content/script", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "research", topic: project.topic }) });
      const d = await res.json();
      setResult(d.content || "Keine Ergebnisse.");
    } catch { setResult("Fehler. ANTHROPIC_API_KEY_CONTENT prüfen."); }
    setLoading(false);
  }

  return (
    <div style={{ padding: "20px 20px 24px", borderTop: "1px solid #1a2d44" }}>
      <div style={{ ...S.card, padding: "12px 16px", marginBottom: 16 }}>
        <p style={{ ...S.label, marginBottom: 4 }}>Thema</p>
        <p style={{ fontSize: 13, color: "#e2e8f0" }}>{project.topic}</p>
      </div>
      {!result ? (
        <button onClick={run} disabled={loading} style={{ ...S.purpleBtn }}>
          {loading && <Spinner />} {loading ? "Recherchiere..." : "Research starten →"}
        </button>
      ) : (
        <>
          <div style={{ background: "#0a1220", border: "1px solid #1a2d44", borderRadius: 8, padding: "16px", maxHeight: 260, overflowY: "auto", marginBottom: 16 }}>
            <pre style={{ ...S.mono, fontSize: 11, color: "#cbd5e1", whiteSpace: "pre-wrap", lineHeight: 1.7 }}>{result}</pre>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => setResult("")} style={S.ghostBtn}><RotateCcw size={12} /> Neu</button>
            <button onClick={() => onNext(result)} style={S.purpleBtn}>Script generieren →</button>
          </div>
        </>
      )}
    </div>
  );
}

// ── Step 3: Script ────────────────────────────────────────────────────────────

interface ScriptData { hookOptions: { type: string; text: string }[]; script: string; }

function ScriptStep({ project, research, onNext }: { project: Project; research: string; onNext: (d: ScriptData) => void }) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<ScriptData | null>(null);
  const [selected, setSelected] = useState(0);

  async function gen() {
    setLoading(true);
    try {
      const res = await fetch("/api/content/script", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "script", project, research }) });
      setData(await res.json());
    } catch { setData({ hookOptions: [{ type: "error", text: "API-Fehler. Key prüfen." }], script: "" }); }
    setLoading(false);
  }

  function formatScript(s: string) {
    return s.split("\n").map((line, i) => {
      const isMarker = /^\[TIMESTAMP|^\[B-ROLL|^\[SCREEN|^\[ENERGY/.test(line);
      return (
        <span key={i} style={{ display: "block", color: isMarker ? "#a78bfa" : "#cbd5e1", fontWeight: isMarker ? 600 : 400 }}>
          {line || " "}
        </span>
      );
    });
  }

  return (
    <div style={{ padding: "20px 20px 24px", borderTop: "1px solid #1a2d44" }}>
      {!data ? (
        <button onClick={gen} disabled={loading} style={S.purpleBtn}>
          {loading && <Spinner />} {loading ? "Generiere Script..." : "Script generieren →"}
        </button>
      ) : (
        <>
          {/* Hook Options */}
          <div style={{ marginBottom: 20 }}>
            <p style={{ ...S.label, marginBottom: 12 }}>Hook Options (pick one)</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {data.hookOptions.map((h, i) => (
                <button
                  key={i}
                  onClick={() => setSelected(i)}
                  style={{
                    textAlign: "left", padding: "12px 16px", borderRadius: 8,
                    background: selected === i ? "rgba(124,58,237,0.12)" : "#0a1220",
                    border: `1px solid ${selected === i ? "rgba(124,58,237,0.4)" : "#1a2d44"}`,
                    cursor: "pointer",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <span style={{ ...S.mono, fontSize: 10, color: "#7c3aed" }}>{h.type}</span>
                    {i === selected && <span style={{ fontSize: 10 }}>⭐</span>}
                  </div>
                  <p style={{ fontSize: 12, color: "#94a3b8", lineHeight: 1.5 }}>{h.text}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Full Script */}
          {data.script && (
            <div style={{ marginBottom: 16 }}>
              <p style={{ ...S.label, marginBottom: 10 }}>Full Script</p>
              <div style={{ background: "#0a1220", border: "1px solid #1a2d44", borderRadius: 8, padding: "16px", maxHeight: 340, overflowY: "auto" }}>
                <pre style={{ ...S.mono, fontSize: 11, lineHeight: 1.8 }}>{formatScript(data.script)}</pre>
              </div>
            </div>
          )}

          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={gen} disabled={loading} style={S.ghostBtn}><RotateCcw size={12} /> Re-generate</button>
            <button onClick={() => onNext(data)} style={S.purpleBtn}>Legal Check →</button>
          </div>
        </>
      )}
    </div>
  );
}

// ── Step 4: Legal ─────────────────────────────────────────────────────────────

interface LegalData { status: "PASS" | "WARN" | "BLOCK"; issues: { point: string; quote: string; recommendation: string }[]; }

function LegalStep({ script, onNext }: { script: ScriptData; onNext: (d: LegalData) => void }) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<LegalData | null>(null);

  async function run() {
    setLoading(true);
    try {
      const res = await fetch("/api/content/script", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "legal", script: script.script }) });
      setData(await res.json());
    } catch { setData({ status: "WARN", issues: [{ point: "API", quote: "", recommendation: "Verbindung prüfen" }] }); }
    setLoading(false);
  }

  const statusColor = { PASS: "#22c55e", WARN: "#f59e0b", BLOCK: "#ef4444" };

  return (
    <div style={{ padding: "20px 20px 24px", borderTop: "1px solid #1a2d44" }}>
      <p style={{ ...S.mono, fontSize: 10, color: "#334155", marginBottom: 16, lineHeight: 1.7 }}>
        10-Punkte-Check: Namen · Interna · Finanzberatung · Versprechen · DSGVO · Rechtsberatung · Positionen · Agenten-Details · Konkurrenten · Gesundheit
      </p>
      {!data ? (
        <button onClick={run} disabled={loading} style={S.purpleBtn}>
          {loading && <Spinner />} {loading ? "Prüfe..." : "Privacy Check starten →"}
        </button>
      ) : (
        <>
          <div style={{
            padding: "14px 18px", borderRadius: 9, marginBottom: 16,
            background: `${statusColor[data.status]}12`,
            border: `1px solid ${statusColor[data.status]}30`,
            display: "flex", alignItems: "center", gap: 10,
          }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: statusColor[data.status], flexShrink: 0 }} />
            <span style={{ ...S.mono, fontSize: 13, fontWeight: 700, color: statusColor[data.status] }}>{data.status}</span>
            {data.status === "PASS" && <span style={{ fontSize: 11, color: "#475569" }}>— Script ist aufnahmebereit.</span>}
          </div>
          {data.issues.map((issue, i) => (
            <div key={i} style={{ padding: "12px 16px", background: "#0a1220", border: "1px solid #1a2d44", borderRadius: 8, marginBottom: 8 }}>
              <p style={{ ...S.mono, fontSize: 10, color: "#7c3aed", marginBottom: 4 }}>{issue.point}</p>
              {issue.quote && <p style={{ fontSize: 11, color: "#f59e0b", fontStyle: "italic", marginBottom: 4 }}>"{issue.quote}"</p>}
              <p style={{ fontSize: 11, color: "#94a3b8" }}>{issue.recommendation}</p>
            </div>
          ))}
          {data.status !== "BLOCK" && (
            <button onClick={() => onNext(data)} style={{ ...S.purpleBtn, marginTop: 12 }}>Titel generieren →</button>
          )}
          {data.status === "BLOCK" && (
            <p style={{ ...S.mono, fontSize: 11, color: "#ef4444", marginTop: 12 }}>Script muss überarbeitet werden.</p>
          )}
        </>
      )}
    </div>
  );
}

// ── Step 5: Titles ────────────────────────────────────────────────────────────

function TitlesStep({ project, script }: { project: Project; script: ScriptData }) {
  const [loading, setLoading] = useState(false);
  const [titles, setTitles] = useState<{ title: string; analysis: string; score: number }[]>([]);

  async function gen() {
    setLoading(true);
    try {
      const res = await fetch("/api/content/script", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "titles", project, script: script.script }) });
      const d = await res.json();
      setTitles(d.titles || []);
    } catch { setTitles([{ title: "API-Fehler", analysis: "", score: 0 }]); }
    setLoading(false);
  }

  return (
    <div style={{ padding: "20px 20px 24px", borderTop: "1px solid #1a2d44" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <button onClick={gen} disabled={loading} style={{ ...S.purpleBtn, background: "transparent", border: "1px solid #1a2d44", color: "#94a3b8" }}>
          {loading && <Spinner />}
          <RotateCcw size={11} /> Re-generate Titles
          <span style={{ ...S.mono, fontSize: 9, color: "#475569", background: "#0a1220", padding: "2px 6px", borderRadius: 4 }}>+ research</span>
          <span style={{ ...S.mono, fontSize: 9, color: "#475569", background: "#0a1220", padding: "2px 6px", borderRadius: 4 }}>+ script</span>
        </button>
      </div>
      {titles.length === 0 && (
        <button onClick={gen} disabled={loading} style={S.purpleBtn}>
          {loading && <Spinner />} {loading ? "Generiere..." : "Titel generieren →"}
        </button>
      )}
      {titles.map((t, i) => (
        <div key={i} style={{ padding: "16px 18px", background: "#0a1220", border: "1px solid #1a2d44", borderRadius: 9, marginBottom: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, marginBottom: 6 }}>
            <p style={{ fontSize: 13, color: "#e2e8f0", fontWeight: 500, lineHeight: 1.4 }}>{t.title}</p>
            <span style={{ ...S.mono, fontSize: 11, color: t.score >= 8 ? "#22c55e" : t.score >= 6 ? "#f59e0b" : "#475569", flexShrink: 0, fontWeight: 700 }}>
              +{t.score}
            </span>
          </div>
          <p style={{ fontSize: 11, color: "#475569", marginBottom: 8, lineHeight: 1.5 }}>{t.analysis}</p>
          <button
            onClick={() => navigator.clipboard.writeText(t.title)}
            style={{ ...S.mono, fontSize: 10, color: "#7c3aed", background: "none", border: "none", cursor: "pointer", padding: 0 }}
          >
            Copy
          </button>
        </div>
      ))}
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────

const STEPS: { id: Step; label: string; Icon: React.ElementType }[] = [
  { id: "setup",    label: "Topic & Setup",  Icon: FileText },
  { id: "research", label: "Research",       Icon: Search   },
  { id: "script",   label: "Script",         Icon: FileText },
  { id: "legal",    label: "Legal Check",    Icon: Shield   },
  { id: "titles",   label: "Titles",         Icon: Type     },
];

export default function VideoCreationPage() {
  const [step, setStep] = useState<Step>("setup");
  const [project, setProject] = useState<Project | null>(null);
  const [research, setResearch] = useState("");
  const [scriptData, setScriptData] = useState<ScriptData | null>(null);

  const idx = STEPS.findIndex(s => s.id === step);
  const getStatus = (id: Step): "active" | "done" | "pending" => {
    const i = STEPS.findIndex(s => s.id === id);
    return i < idx ? "done" : i === idx ? "active" : "pending";
  };

  return (
    <div style={{ padding: "40px 44px", maxWidth: 900 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" }}>Video Creation</h1>
        <p style={{ fontSize: 12, color: "#475569", marginTop: 6 }}>Research, script, and title pipeline</p>
      </div>

      <div style={{ marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
        <p style={{ fontSize: 11, color: "#475569", fontFamily: "JetBrains Mono, monospace" }}>Project:</p>
        <button style={{ fontSize: 11, color: "#7c3aed", background: "none", border: "none", cursor: "pointer", fontFamily: "JetBrains Mono, monospace" }}>
          + New Project
        </button>
      </div>

      <div>
        {STEPS.map((s, i) => {
          const status = getStatus(s.id);
          return (
            <div key={s.id} style={{ marginBottom: status === "active" ? 0 : 0 }}>
              <div style={{ borderRadius: 10, border: status === "active" ? "1px solid rgba(124,58,237,0.3)" : "1px solid #1a2d44", marginBottom: status === "active" ? 0 : 8, overflow: "hidden" }}>
                <StepRow
                  num={i + 1}
                  label={s.label}
                  Icon={s.Icon}
                  status={status}
                  onClick={() => status === "done" && setStep(s.id)}
                />
                {status === "active" && (
                  <>
                    {s.id === "setup" && <SetupStep onNext={p => { setProject(p); setStep("research"); }} />}
                    {s.id === "research" && project && <ResearchStep project={project} onNext={r => { setResearch(r); setStep("script"); }} />}
                    {s.id === "script" && project && <ScriptStep project={project} research={research} onNext={d => { setScriptData(d); setStep("legal"); }} />}
                    {s.id === "legal" && scriptData && <LegalStep script={scriptData} onNext={() => setStep("titles")} />}
                    {s.id === "titles" && project && scriptData && <TitlesStep project={project} script={scriptData} />}
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* CSS for spinner */}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
