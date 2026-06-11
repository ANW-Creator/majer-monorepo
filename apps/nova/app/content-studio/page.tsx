"use client";

import { useState } from "react";
import Link from "next/link";
import { Users, Eye, Video, ChevronLeft, ChevronRight, Plus, PlayCircle } from "lucide-react";

// ── Design Tokens ─────────────────────────────────────────────────────────────

const S = {
  card: {
    background: "#0f1923",
    border: "1px solid #1a2d44",
    borderRadius: 12,
  } as React.CSSProperties,
  label: {
    fontSize: 10,
    color: "#475569",
    textTransform: "uppercase" as const,
    letterSpacing: "0.08em",
    fontFamily: "JetBrains Mono, monospace",
  } as React.CSSProperties,
  mono: {
    fontFamily: "JetBrains Mono, monospace",
  } as React.CSSProperties,
};

// ── KPI ───────────────────────────────────────────────────────────────────────

function Kpi({ label, value, Icon }: { label: string; value: string; Icon: React.ElementType }) {
  return (
    <div style={{ ...S.card, padding: "22px 24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <span style={S.label}>{label}</span>
        <Icon size={16} color="#1e3050" strokeWidth={1.5} />
      </div>
      <p style={{ fontSize: 38, fontWeight: 700, color: "#e2e8f0", lineHeight: 1, letterSpacing: "-0.03em" }}>
        {value}
      </p>
    </div>
  );
}

// ── Wochenplan ────────────────────────────────────────────────────────────────

function Wochenplan() {
  const now = new Date();
  const todayIdx = (now.getDay() + 6) % 7;
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - todayIdx);
  const days = ["MO", "DI", "MI", "DO", "FR", "SA", "SO"];
  const kw = getKW(now);

  return (
    <div style={{ ...S.card, padding: "22px 24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0", marginBottom: 4 }}>Wochenplan</h2>
          <p style={{ ...S.mono, fontSize: 11, color: "#475569" }}>
            {`${getWeekMon(weekStart)} – ${getWeekSun(weekStart)}`} · aktuelle Woche
          </p>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {[ChevronLeft, ChevronRight].map((Icon, i) => (
            <button key={i} style={{ background: "none", border: "1px solid #1a2d44", borderRadius: 6, padding: "4px 7px", cursor: "pointer", display: "flex" }}>
              <Icon size={13} color="#475569" />
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6 }}>
        {days.map((day, i) => {
          const date = new Date(weekStart);
          date.setDate(weekStart.getDate() + i);
          const isToday = i === todayIdx;
          return (
            <div key={day} style={{ textAlign: "center" }}>
              <p style={{ ...S.mono, fontSize: 9, color: isToday ? "#a78bfa" : "#334155", textTransform: "uppercase", marginBottom: 5, letterSpacing: "0.06em" }}>
                {day}
              </p>
              <p style={{ fontSize: 12, color: isToday ? "#a78bfa" : "#475569", fontWeight: isToday ? 700 : 400, marginBottom: 6 }}>
                {date.getDate()}
              </p>
              <div style={{
                height: 52,
                borderRadius: 7,
                border: `1px solid ${isToday ? "rgba(167,139,250,0.25)" : "#182030"}`,
                background: isToday ? "rgba(124,58,237,0.07)" : "transparent",
              }} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Letzte Videos ─────────────────────────────────────────────────────────────

function LetzteVideos() {
  return (
    <div style={{ ...S.card, padding: "22px 24px", flex: 1 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
        <PlayCircle size={14} color="#7c3aed" strokeWidth={2} />
        <h3 style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>Letzte Videos</h3>
      </div>
      <p style={{ fontSize: 12, color: "#334155", marginBottom: 20, lineHeight: 1.6 }}>
        Noch keine Videos veröffentlicht.
      </p>
      <Link href="/content-studio/calendar" style={{ ...S.mono, fontSize: 11, color: "#7c3aed", textDecoration: "none" }}>
        → Kalender
      </Link>
    </div>
  );
}

// ── Nächste Items ─────────────────────────────────────────────────────────────

function NaechsteItems() {
  return (
    <div style={{ ...S.card, padding: "22px 24px", flex: 1 }}>
      <div style={{ marginBottom: 16 }}>
        <h3 style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", marginBottom: 4 }}>Nächste Items</h3>
        <p style={{ fontSize: 11, color: "#334155" }}>Titel</p>
      </div>

      <div style={{ borderBottom: "1px solid #182030", paddingBottom: 16, marginBottom: 16 }}>
        <p style={{ fontSize: 12, color: "#334155", marginBottom: 12 }}>Keine geplanten Videos.</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 80px", gap: 8 }}>
          <p style={{ fontSize: 10, color: "#334155" }}>Titel</p>
          <p style={{ fontSize: 10, color: "#334155" }}>Plattf…</p>
        </div>
      </div>

      <Link
        href="/content-studio/video-creation"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          padding: "7px 14px",
          borderRadius: 7,
          background: "rgba(124,58,237,0.14)",
          border: "1px solid rgba(124,58,237,0.3)",
          color: "#a78bfa",
          fontSize: 12,
          ...S.mono,
          textDecoration: "none",
          fontWeight: 500,
        }}
      >
        <Plus size={12} />
        Neues Video
      </Link>
    </div>
  );
}

// ── Faceless Placeholder ──────────────────────────────────────────────────────

function FacelessView() {
  return (
    <div style={{ ...S.card, padding: "60px 40px", textAlign: "center" }}>
      <p style={{ fontSize: 13, color: "#475569", marginBottom: 8 }}>NOVA Faceless Portfolio</p>
      <p style={{ ...S.mono, fontSize: 11, color: "#1e3050" }}>187.127.70.15:8001 — Integration kommt in Block 3</p>
    </div>
  );
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function getKW(d: Date) {
  const t = new Date(d); t.setHours(0,0,0,0); t.setDate(t.getDate()+3-((t.getDay()+6)%7));
  const w = new Date(t.getFullYear(),0,4);
  return 1+Math.round(((t.getTime()-w.getTime())/86400000-3+((w.getDay()+6)%7))/7);
}
function fmt(d: Date) { return `${d.getDate().toString().padStart(2,"0")}.${(d.getMonth()+1).toString().padStart(2,"0")}`; }
function getWeekMon(s: Date) { return fmt(s); }
function getWeekSun(s: Date) { const e = new Date(s); e.setDate(s.getDate()+6); return fmt(e); }

// ── Page ──────────────────────────────────────────────────────────────────────

export default function OverviewPage() {
  const [tab, setTab] = useState<"personal" | "faceless">("personal");

  const tabBtn = (t: "personal" | "faceless", lbl: string) => (
    <button
      onClick={() => setTab(t)}
      style={{
        padding: "6px 18px",
        fontSize: 12,
        ...S.mono,
        background: "none",
        border: "none",
        borderBottom: tab === t ? "2px solid #7c3aed" : "2px solid transparent",
        color: tab === t ? "#a78bfa" : "#475569",
        cursor: "pointer",
        transition: "all 0.15s",
        whiteSpace: "nowrap" as const,
      }}
    >
      {lbl}
    </button>
  );

  return (
    <div style={{ padding: "40px 44px", maxWidth: 1080 }}>

      {/* ── Header ──────────────────────────────── */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
        <div>
          <p style={{ ...S.label, marginBottom: 8 }}>Aktiver Client</p>
          <h1 style={{ fontSize: 28, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em", lineHeight: 1 }}>
            Heinrich Majer
          </h1>
          <p style={{ fontSize: 13, color: "#475569", marginTop: 7 }}>
            Channel-KPIs + Wochenplanung auf einen Blick
          </p>
        </div>
        <div style={{ borderBottom: "1px solid #182030", display: "flex", paddingBottom: 0, marginTop: 8 }}>
          {tabBtn("personal", "Personal Brand")}
          {tabBtn("faceless", "Faceless Portfolio")}
        </div>
      </div>

      {tab === "faceless" ? <FacelessView /> : (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* KPI Row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
            <Kpi label="Subscribers" value="—" Icon={Users} />
            <Kpi label="Total Views" value="—" Icon={Eye} />
            <Kpi label="Videos" value="0" Icon={Video} />
          </div>

          {/* Wochenplan */}
          <Wochenplan />

          {/* Bottom row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <LetzteVideos />
            <NaechsteItems />
          </div>
        </div>
      )}
    </div>
  );
}
