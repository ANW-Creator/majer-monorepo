"use client";

import { useState } from "react";
import { Plus, Trash2, ExternalLink, CalendarDays, Eye } from "lucide-react";

const S = {
  page:  { padding: "40px 44px", maxWidth: 900 } as React.CSSProperties,
  card:  { background: "#0f1923", border: "1px solid #1a2d44", borderRadius: 12 } as React.CSSProperties,
  mono:  { fontFamily: "JetBrains Mono, monospace" } as React.CSSProperties,
  label: { fontSize: 10, color: "#475569", textTransform: "uppercase" as const, letterSpacing: "0.08em", fontFamily: "JetBrains Mono, monospace" } as React.CSSProperties,
  input: { width: "100%", boxSizing: "border-box" as const, background: "#0a1220", border: "1px solid #1a2d44", borderRadius: 8, padding: "9px 14px", color: "#e2e8f0", fontSize: 12, outline: "none" } as React.CSSProperties,
  purpleBtn: { display: "flex", alignItems: "center", justifyContent: "center", gap: 8, width: "100%", padding: "10px 0", borderRadius: 8, background: "#7c3aed", border: "none", color: "#f1f5f9", fontSize: 12, fontFamily: "JetBrains Mono, monospace", cursor: "pointer", fontWeight: 500 } as React.CSSProperties,
};

interface Item { id: string; title: string; date: string; ref?: string; }

function getKW(d: Date) {
  const t = new Date(d); t.setHours(0,0,0,0); t.setDate(t.getDate()+3-((t.getDay()+6)%7));
  const w = new Date(t.getFullYear(),0,4);
  return 1+Math.round(((t.getTime()-w.getTime())/86400000-3+((w.getDay()+6)%7))/7);
}
function fmtDate(s: string) {
  const d = new Date(s);
  const days = ["So","Mo","Di","Mi","Do","Fr","Sa"];
  return `KW ${getKW(d)} · ${days[d.getDay()]} ${d.getDate().toString().padStart(2,"0")}.${(d.getMonth()+1).toString().padStart(2,"0")}`;
}

export default function CalendarPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [ref, setRef] = useState("");

  const today = new Date().toISOString().split("T")[0];
  const add = () => {
    if (!title.trim() || !date) return;
    setItems(p => [...p, { id: crypto.randomUUID(), title, date, ref: ref || undefined }]);
    setTitle(""); setDate(""); setRef("");
  };
  const remove = (id: string) => setItems(p => p.filter(i => i.id !== id));

  const upcoming = items.filter(i => i.date >= today).sort((a,b) => a.date.localeCompare(b.date));
  const past     = items.filter(i => i.date < today ).sort((a,b) => b.date.localeCompare(a.date));

  return (
    <div style={S.page}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" }}>Content Calendar</h1>
        <p style={{ fontSize: 12, color: "#475569", marginTop: 6 }}>Aktiver Kanal: heinrich-majer</p>
      </div>

      {/* New Idea Form */}
      <div style={{ ...S.card, padding: "22px 24px", marginBottom: 20 }}>
        <p style={{ ...S.label, marginBottom: 16 }}>+ Neue Idee einplanen</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <input
            type="text" value={title} onChange={e => setTitle(e.target.value)}
            placeholder="Titel der Idee"
            style={S.input}
          />
          <input
            type="text" value={ref} onChange={e => setRef(e.target.value)}
            placeholder="Referenz-Video (URL, optional)"
            style={S.input}
          />
          <input
            type="date" value={date} onChange={e => setDate(e.target.value)}
            style={S.input}
          />
          <button onClick={add} disabled={!title.trim() || !date} style={{ ...S.purpleBtn, opacity: title && date ? 1 : 0.4 }}>
            Einplanen
          </button>
        </div>
      </div>

      {/* Geplant */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
          <CalendarDays size={14} color="#7c3aed" strokeWidth={2} />
          <span style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0" }}>Geplant</span>
        </div>
        {upcoming.length === 0 ? (
          <p style={{ fontSize: 12, color: "#334155", fontStyle: "italic", paddingLeft: 22 }}>Keine geplanten Videos.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {upcoming.map(item => (
              <div key={item.id} style={{ ...S.card, padding: "14px 18px", display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                <div>
                  <p style={{ ...S.mono, fontSize: 10, color: "#475569", marginBottom: 5 }}>{fmtDate(item.date)}</p>
                  <p style={{ fontSize: 13, color: "#e2e8f0", fontWeight: 500 }}>{item.title}</p>
                  {item.ref && <p style={{ ...S.mono, fontSize: 10, color: "#7c3aed", marginTop: 4 }}>↗ Referenz</p>}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 2 }}>
                  <a href="/content-studio/video-creation" style={{ ...S.mono, fontSize: 10, color: "#7c3aed", textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}>
                    <ExternalLink size={10} /> Pipeline
                  </a>
                  <button onClick={() => remove(item.id)} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                    <Trash2 size={13} color="#334155" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Veröffentlicht */}
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
          <Eye size={14} color="#475569" strokeWidth={2} />
          <span style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0" }}>Veröffentlicht</span>
        </div>
        {past.length === 0 ? (
          <p style={{ fontSize: 12, color: "#334155", fontStyle: "italic", paddingLeft: 22 }}>
            Noch keine Videos. YouTube API verbinden für automatischen Import.
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {past.map(item => (
              <div key={item.id} style={{ ...S.card, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <p style={{ ...S.mono, fontSize: 10, color: "#334155", marginBottom: 4 }}>{fmtDate(item.date)}</p>
                  <p style={{ fontSize: 13, color: "#94a3b8" }}>{item.title}</p>
                </div>
                <button onClick={() => remove(item.id)} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                  <Trash2 size={13} color="#1e3050" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
