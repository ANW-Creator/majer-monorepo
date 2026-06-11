"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Lightbulb,
  Video,
  Image,
  Upload,
  RefreshCw,
  Smartphone,
  Calendar,
  BarChart3,
  Users,
  Newspaper,
  ChevronDown,
} from "lucide-react";

const NAV = [
  { href: "/content-studio",               label: "Overview",       Icon: LayoutDashboard },
  { href: "/content-studio/ideation",       label: "Ideation",       Icon: Lightbulb       },
  { href: "/content-studio/video-creation", label: "Video Creation", Icon: Video           },
  { href: "/content-studio/thumbnails",     label: "Thumbnails",     Icon: Image           },
  { href: "/content-studio/publishing",     label: "Publishing",     Icon: Upload          },
  { href: "/content-studio/repurpose",      label: "Repurpose",      Icon: RefreshCw       },
  { href: "/content-studio/shorts",         label: "Shorts",         Icon: Smartphone      },
  { href: "/content-studio/calendar",       label: "Calendar",       Icon: Calendar        },
  { href: "/content-studio/analytics",      label: "Analytics",      Icon: BarChart3       },
  { href: "/content-studio/peers",          label: "Peers",          Icon: Users           },
  { href: "/content-studio/ai-news",        label: "AI News",        Icon: Newspaper       },
];

function TradingBadge() {
  const d = new Date();
  const locked = d.getDay() === 0 || d.getDay() === 6;
  const h = d.getHours();
  const kz = !locked && ((h >= 8 && h <= 12) || (h >= 14 && h <= 17));
  const color = locked ? "#f59e0b" : kz ? "#22c55e" : "#475569";
  const label = locked ? "LOCKED — Wochenende" : kz ? "ACTIVE — Killzone" : "Aktiv";

  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 7,
      padding: "6px 16px 10px",
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: color, flexShrink: 0 }} />
      <span style={{ fontSize: 10, color, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.02em" }}>
        Trading: {label}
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
          <span style={{ color: "#7c3aed", fontSize: 14, lineHeight: 1 }}>✦</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#f1f5f9", letterSpacing: "-0.01em" }}>
            Content Studio
          </span>
        </div>
        <p style={{ fontSize: 10, color: "#334155", fontFamily: "JetBrains Mono, monospace", marginLeft: 22 }}>
          Personal Brand
        </p>
      </div>

      {/* ── Channel ───────────────────────────────── */}
      <div style={{ padding: "10px 16px 12px", borderBottom: "1px solid #182030" }}>
        <p style={{ fontSize: 9, color: "#334155", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 5, fontFamily: "JetBrains Mono, monospace" }}>
          Eigener Kanal
        </p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 13, color: "#e2e8f0", fontWeight: 500 }}>Heinrich Majer</span>
          <ChevronDown size={13} color="#334155" />
        </div>
      </div>

      {/* ── Trading ───────────────────────────────── */}
      <TradingBadge />

      {/* ── Nav ──────────────────────────────────── */}
      <nav style={{ flex: 1, paddingBottom: 8 }}>
        {NAV.map(({ href, label, Icon }) => {
          const active = href === "/content-studio"
            ? pathname === "/content-studio"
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

      {/* ── Footer ───────────────────────────────── */}
      <div style={{ borderTop: "1px solid #1e3050", padding: "14px 8px 10px" }}>
        <p style={{ fontSize: 9, color: "#475569", textTransform: "uppercase", letterSpacing: "0.12em", fontFamily: "JetBrains Mono, monospace", padding: "0 8px 8px" }}>
          Andere Bereiche
        </p>
        <Link href="/ops" style={{ textDecoration: "none" }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 9,
            padding: "9px 10px", borderRadius: 6,
            background: "rgba(99,102,241,0.07)",
            border: "1px solid rgba(99,102,241,0.15)",
            margin: "0 0 4px",
          }}>
            <span style={{ fontSize: 13, color: "#6366f1", lineHeight: 1 }}>◈</span>
            <span style={{ fontSize: 12, fontFamily: "JetBrains Mono, monospace", color: "#94a3b8", letterSpacing: "-0.01em" }}>Trading</span>
          </div>
        </Link>
      </div>
    </aside>
  );
}

export default function ContentStudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", height: "100vh", background: "#080e17" }}>
      <Sidebar />
      <main style={{ flex: 1, minWidth: 0, overflowY: "auto", height: "100%" }}>{children}</main>
    </div>
  );
}
