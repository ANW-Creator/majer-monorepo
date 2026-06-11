"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { usePersona } from "@/components/PersonaProvider";
import { PERSONAS } from "@/lib/persona";

const NAV_LINKS = [
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/lernpfade", label: "Lernpfade" },
  { href: "/mitmachen", label: "Mitmachen" },
];

export function Nav() {
  const pathname = usePathname();
  const { persona, openModal } = usePersona();
  const personaData = persona ? PERSONAS[persona] : null;
  const [onDarkHero, setOnDarkHero] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-section");
    if (!hero) {
      setOnDarkHero(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setOnDarkHero(entry.isIntersecting),
      { threshold: 0.15 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-500 ${
        onDarkHero
          ? "bg-transparent border-paper/10"
          : "bg-paper/90 backdrop-blur-md border-divider"
      }`}
    >
      <nav className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Wordmark */}
        <Link
          href="/"
          className={`font-display font-light tracking-[0.25em] uppercase hover:opacity-70 transition-all duration-500 ${
            onDarkHero ? "text-paper/90" : "text-primary"
          }`}
          style={{ fontSize: "1.1rem" }}
        >
          MAJER
        </Link>

        {/* Links */}
        <ul className="hidden md:flex items-center gap-7 font-sans text-[12px] tracking-wide">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive =
              pathname === href || pathname.startsWith(href + "/");
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`transition-colors duration-300 ${
                    onDarkHero
                      ? isActive
                        ? "text-paper"
                        : "text-paper/50 hover:text-paper/80"
                      : isActive
                        ? "text-primary"
                        : "text-muted hover:text-primary"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Persona badge */}
        <button
          onClick={openModal}
          className={`flex items-center gap-2 font-sans text-[11px] border rounded-full px-4 py-1.5 transition-colors duration-300 group ${
            onDarkHero
              ? "border-paper/20 hover:border-paper/40"
              : "border-divider hover:border-primary/50"
          }`}
        >
          {personaData ? (
            <>
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: personaData.accent }}
              />
              <span
                className={`transition-colors duration-300 ${
                  onDarkHero
                    ? "text-paper/60 group-hover:text-paper"
                    : "text-muted group-hover:text-ink"
                }`}
              >
                {personaData.label}
              </span>
            </>
          ) : (
            <span
              className={`transition-colors duration-300 ${
                onDarkHero
                  ? "text-paper/60 group-hover:text-paper"
                  : "text-muted group-hover:text-ink"
              }`}
            >
              Wer bist du?
            </span>
          )}
        </button>
      </nav>
    </header>
  );
}
