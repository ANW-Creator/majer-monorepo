"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_GROUPS = [
  {
    label: "ÜBERSICHT",
    items: [
      { href: "/cockpit", label: "Cockpit" },
      { href: "/seele", label: "Seele" },
    ],
  },
  {
    label: "LEBENSBEREICHE",
    items: [
      { href: "/verein", label: "Verein" },
      { href: "/kalender", label: "Kalender" },
      { href: "/trading", label: "Trading" },
      { href: "/tasks", label: "Aufgaben" },
    ],
  },
  {
    label: "SYSTEM",
    items: [
      { href: "/agents", label: "Agenten" },
      { href: "/content", label: "Content" },
      { href: "/brand", label: "Brand" },
      { href: "/settings", label: "Einstellungen" },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[220px] flex-shrink-0 flex flex-col h-screen bg-[#111827] border-r border-[#1f2937]">
      {/* Header */}
      <div className="px-5 py-5 border-b border-[#1f2937]">
        <div className="flex items-center justify-between">
          <span
            className="text-white font-sans text-sm font-medium tracking-widest uppercase"
            style={{ letterSpacing: "0.15em" }}
          >
            MAJER OS
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-[10px] text-emerald-400 font-sans">Live</span>
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="px-2 mb-1.5 text-[10px] font-sans font-medium text-[#6b7280] tracking-widest uppercase">
              {group.label}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const isActive =
                  pathname === item.href ||
                  pathname.startsWith(item.href + "/");
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`flex items-center px-2 py-1.5 rounded-md text-sm font-sans transition-colors ${
                        isActive
                          ? "bg-[#1a3d4d] text-white font-medium"
                          : "text-[#9ca3af] hover:text-white hover:bg-[#1f2937]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-[#1f2937]">
        <p className="text-[11px] text-[#4b5563] font-sans">
          MAJER e.V. — lokal
        </p>
      </div>
    </aside>
  );
}
