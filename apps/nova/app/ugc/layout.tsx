"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  Package,
  UserSquare,
  Clapperboard,
  GalleryVerticalEnd,
  Wallet,
  ChevronDown,
} from "lucide-react";

const NAV = [
  { href: "/ugc",            label: "Overview",          Icon: LayoutDashboard      },
  { href: "/ugc/abnehmer",   label: "Abnehmer",          Icon: Briefcase            },
  { href: "/ugc/produkte",   label: "Produkte & Briefs", Icon: Package              },
  { href: "/ugc/avatare",    label: "Avatare",           Icon: UserSquare           },
  { href: "/ugc/produktion", label: "Produktion",        Icon: Clapperboard         },
  { href: "/ugc/portfolio",  label: "Portfolio",         Icon: GalleryVerticalEnd   },
  { href: "/ugc/finanzen",   label: "Finanzen",          Icon: Wallet               },
];

function PhaseBadge() {
  // Phase 0 = Beweis (Gratis/Trial), Phase 1 = Commit. Statisch auf Phase 0 bis Keys gesetzt.
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 7, padding: "6px 16px 10px" }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#f59e0b", flexShrink: 0 }} />
      <span style={{ fontSize: 10, color: "#f59e0b", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.02em" }}>
        Phase 0 — Beweis (Trial)
      </span>
    </div>
  );
}

function Sidebar() {
  const pathname = usePathname();

  return (
    <aside style={{
      width: 240,
      minWidth: 240,
      background: "#0b1220",
      borderRight: "1px solid #182030",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      flexShrink: 0,
      overflowY: "auto",
      overflowX: "hidden",
    }}>

      {/* ── Brand ─────────────────────────────────── */}
      <div style={{ padding: "18px 16px 14px", borderBottom: "1px solid #182030" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
          <span style={{ color: "#7c3aed", fontSize: 14, lineHeight: 1 }}>◆</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#f1f5f9", letterSpacing: "-0.01em" }}>
            UGC Studio
          </span>
        </div>
        <p style={{ fontSize: 10, color: "#334155", fontFamily: "JetBrains Mono, monospace", marginLeft: 22 }}>
          Synthetic Creators
        </p>
      </div>

      {/* ── Aktiver Abnehmer ──────────────────────── */}
      <div style={{ padding: "10px 16px 12px", borderBottom: "1px solid #182030" }}>
        <p style={{ fontSize: 9, color: "#334155", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 5, fontFamily: "JetBrains Mono, monospace" }}>
          Aktiver Abnehmer
        </p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 13, color: "#e2e8f0", fontWeight: 500 }}>— kein Kunde —</span>
          <ChevronDown size={13} color="#334155" />
        </div>
      </div>

      {/* ── Phase ─────────────────────────────────── */}
      <PhaseBadge />

      {/* ── Nav ──────────────────────────────────── */}
      <nav style={{ flex: 1, paddingBottom: 8 }}>
        {NAV.map(({ href, label, Icon }) => {
          const active = href === "/ugc"
            ? pathname === "/ugc"
            : pathname.startsWith(href);

          return (
            <Link key={href} href={href} style={{ textDecoration: "none" }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 11,
                padding: "9px 16px",
                margin: "1px 4px",
                borderRadius: 6,
                background: active ? "rgba(124,58,237,0.18)" : "transparent",
                cursor: "pointer",
                transition: "background 0.12s",
              }}>
                <Icon
                  size={15}
                  strokeWidth={active ? 2.2 : 1.6}
                  color={active ? "#c4b5fd" : "#475569"}
                  style={{ flexShrink: 0 }}
                />
                <span style={{
                  fontSize: 13,
                  color: active ? "#e2e8f0" : "#64748b",
                  fontWeight: active ? 500 : 400,
                  letterSpacing: "-0.01em",
                }}>
                  {label}
                </span>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* ── Footer Crosslinks ────────────────────── */}
      <div style={{ borderTop: "1px solid #1e3050", padding: "14px 8px 10px" }}>
        <p style={{ fontSize: 9, color: "#475569", textTransform: "uppercase", letterSpacing: "0.12em", fontFamily: "JetBrains Mono, monospace", padding: "0 8px 8px" }}>
          Andere Bereiche
        </p>
        {[
          { href: "/content-studio", glyph: "✦", label: "Content Studio" },
          { href: "/ops",            glyph: "◈", label: "Ops" },
        ].map(({ href, glyph, label }) => (
          <Link key={href} href={href} style={{ textDecoration: "none" }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 9,
              padding: "9px 10px", borderRadius: 6,
              background: "rgba(99,102,241,0.07)",
              border: "1px solid rgba(99,102,241,0.15)",
              margin: "0 0 4px",
            }}>
              <span style={{ fontSize: 13, color: "#6366f1", lineHeight: 1 }}>{glyph}</span>
              <span style={{ fontSize: 12, fontFamily: "JetBrains Mono, monospace", color: "#94a3b8", letterSpacing: "-0.01em" }}>{label}</span>
            </div>
          </Link>
        ))}
      </div>
    </aside>
  );
}

export default function UgcLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", height: "100vh", background: "#080e17" }}>
      <Sidebar />
      <main style={{ flex: 1, minWidth: 0, overflowY: "auto", height: "100%" }}>{children}</main>
    </div>
  );
}
