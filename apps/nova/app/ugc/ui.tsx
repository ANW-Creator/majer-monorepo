"use client";

import React from "react";

// ── Design Tokens (gespiegelt aus content-studio) ───────────────────────────────

export const S = {
  card:   { background: "#0f1923", border: "1px solid #1a2d44", borderRadius: 12 } as React.CSSProperties,
  mono:   { fontFamily: "JetBrains Mono, monospace" } as React.CSSProperties,
  label:  { fontSize: 10, color: "#475569", textTransform: "uppercase" as const, letterSpacing: "0.08em", fontFamily: "JetBrains Mono, monospace" } as React.CSSProperties,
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

export const COLORS = {
  bg: "#080e17", card: "#0f1923", border: "#1a2d44", input: "#0a1220",
  purple: "#7c3aed", purpleSoft: "#a78bfa", text: "#e2e8f0", textDim: "#475569",
  green: "#22c55e", amber: "#f59e0b", red: "#ef4444",
};

// ── Page Header ─────────────────────────────────────────────────────────────────

export function PageHeader({ title, subtitle, right }: { title: string; subtitle?: string; right?: React.ReactNode }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" }}>{title}</h1>
        {subtitle && <p style={{ fontSize: 12, color: "#475569", marginTop: 6 }}>{subtitle}</p>}
      </div>
      {right}
    </div>
  );
}

// ── Inputs ──────────────────────────────────────────────────────────────────────

export function TextArea({ value, onChange, placeholder, rows = 2 }: {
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
        background: COLORS.input, border: `1px solid ${COLORS.border}`, borderRadius: 8,
        padding: "10px 14px", color: COLORS.text, fontSize: 12,
        fontFamily: "JetBrains Mono, monospace", resize: "none",
        outline: "none", lineHeight: 1.6,
      }}
    />
  );
}

export function TextField({ value, onChange, placeholder }: {
  value: string; onChange: (v: string) => void; placeholder: string;
}) {
  return (
    <input
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        width: "100%", boxSizing: "border-box",
        background: COLORS.input, border: `1px solid ${COLORS.border}`, borderRadius: 8,
        padding: "9px 14px", color: COLORS.text, fontSize: 12,
        fontFamily: "JetBrains Mono, monospace", outline: "none",
      }}
    />
  );
}

export function Spinner() {
  return (
    <span style={{
      width: 12, height: 12, border: "2px solid rgba(255,255,255,0.3)",
      borderTopColor: "#fff", borderRadius: "50%",
      display: "inline-block", animation: "spin 0.7s linear infinite",
    }} />
  );
}

export function SpinKeyframes() {
  return <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>;
}

// ── Output box (mono, scrollable) ───────────────────────────────────────────────

export function OutputBox({ children, maxHeight = 300 }: { children: React.ReactNode; maxHeight?: number }) {
  return (
    <div style={{ background: COLORS.input, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: 16, maxHeight, overflowY: "auto" }}>
      <pre style={{ ...S.mono, fontSize: 11, color: "#cbd5e1", whiteSpace: "pre-wrap", lineHeight: 1.7, margin: 0 }}>{children}</pre>
    </div>
  );
}

// ── Status Pill ─────────────────────────────────────────────────────────────────

const STATUS_COLOR: Record<string, string> = {
  lead: "#475569", kontaktiert: "#6366f1", verhandlung: "#f59e0b", aktiv: "#22c55e", bezahlt: "#a78bfa",
  briefed: "#475569", script_pending: "#6366f1", script_approved: "#22c55e",
  audio_done: "#06b6d4", rendering: "#f59e0b", raw_review: "#f59e0b", assembling: "#f59e0b", completed: "#a78bfa",
  PASS: "#22c55e", WARN: "#f59e0b", BLOCK: "#ef4444",
};

export function Pill({ status }: { status: string }) {
  const c = STATUS_COLOR[status] ?? "#475569";
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: "3px 10px", borderRadius: 20, background: `${c}14`, border: `1px solid ${c}30`,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: c }} />
      <span style={{ ...S.mono, fontSize: 10, color: c }}>{status}</span>
    </span>
  );
}
