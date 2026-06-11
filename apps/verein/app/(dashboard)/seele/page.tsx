"use client";

import { useEffect, useState } from "react";
import {
  personalDay,
  ENERGY_MAP,
  type LifeArea,
} from "@/lib/numerology";

const ASTRO = { ascendant: "Widder", moon: "Skorpion", sun: "Widder" } as const;

const AREAS: { key: LifeArea; label: string }[] = [
  { key: "beruf", label: "Beruf & Berufung" },
  { key: "beziehung", label: "Beziehungen" },
  { key: "spirituell", label: "Spiritualität" },
  { key: "finanzen", label: "Finanzen" },
  { key: "gesundheit", label: "Gesundheit & Körper" },
];

const AREA_INTENTION: Record<LifeArea, string> = {
  beruf: "Welcher konkrete Schritt bringt dich in deiner Arbeit weiter? Setz ihn heute um.",
  beziehung: "Wem möchtest du heute wirklich zuhören? Nimm dir Zeit für echte Verbindung.",
  spirituell: "Was möchtest du ausdrücken? Schreibe, sprich oder gestalte — ohne Ziel.",
  finanzen: "Schau auf eine finanzielle Entscheidung, die du aufschiebst. Erster Schritt.",
  gesundheit: "Bewege deinen Körper heute bewusst. Auch 20 Minuten verändern alles.",
};

type CheckIn = Record<LifeArea, number>;

const EMPTY: CheckIn = {
  beruf: 0,
  beziehung: 0,
  spirituell: 0,
  finanzen: 0,
  gesundheit: 0,
};

function storageKey(d: Date): string {
  return `seele-checkin-${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function lowestRatedArea(checkIn: CheckIn): LifeArea {
  const rated = AREAS.filter((a) => checkIn[a.key] > 0);
  if (rated.length === 0) return "spirituell";
  return rated.reduce((min, a) =>
    checkIn[a.key] < checkIn[min.key] ? a : min
  ).key;
}

export default function SeelePage() {
  const [now, setNow] = useState<Date | null>(null);
  const [checkIn, setCheckIn] = useState<CheckIn>(EMPTY);

  useEffect(() => {
    const today = new Date();
    setNow(today);
    const stored = localStorage.getItem(storageKey(today));
    if (!stored) return;
    try {
      setCheckIn(JSON.parse(stored) as CheckIn);
    } catch {
      // corrupt entry — start fresh
    }
  }, []);

  function setArea(area: LifeArea, value: number) {
    if (!now) return;
    const next = { ...checkIn, [area]: value };
    setCheckIn(next);
    localStorage.setItem(storageKey(now), JSON.stringify(next));
  }

  if (!now) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="font-display text-3xl text-[#1a1a1a]">Seele</h1>
        </div>
      </div>
    );
  }

  const dayNumber = personalDay(
    now.getFullYear(),
    now.getMonth() + 1,
    now.getDate()
  );
  const energy = ENERGY_MAP[dayNumber] ?? ENERGY_MAP[9];
  const isMaster = dayNumber === 11 || dayNumber === 22 || dayNumber === 33;

  const hasRated = AREAS.some((a) => checkIn[a.key] > 0);
  const focusArea = hasRated ? lowestRatedArea(checkIn) : energy.focusArea;
  const focusLabel = AREAS.find((a) => a.key === focusArea)?.label ?? "";

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl text-[#1a1a1a]">Seele</h1>
        <p className="mt-1 text-sm font-sans text-[#6b6b6b]">
          {now.toLocaleDateString("de-DE", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>

      {/* Profil — 3 Spalten */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Lebenszahl */}
        <div className="bg-white rounded-lg border border-[#e5e0d8] px-5 py-5">
          <p className="text-[10px] font-sans font-medium text-[#6b6b6b] tracking-widest uppercase mb-3">
            Lebenszahl
          </p>
          <div className="flex items-baseline gap-3 mb-2">
            <span className="font-display text-5xl text-[#1a3d4d] leading-none">
              3
            </span>
            <span className="font-sans text-sm text-[#6b6b6b]">Ausdruck</span>
          </div>
          <p className="font-sans text-xs text-[#6b6b6b] italic leading-relaxed">
            &ldquo;Ich bin Freude in Bewegung.&rdquo;
          </p>
        </div>

        {/* Astro */}
        <div className="bg-white rounded-lg border border-[#e5e0d8] px-5 py-5">
          <p className="text-[10px] font-sans font-medium text-[#6b6b6b] tracking-widest uppercase mb-3">
            Geburtshoroskop
          </p>
          <div className="space-y-2.5">
            {(
              [
                ["Sonne", ASTRO.sun],
                ["Aszendent", ASTRO.ascendant],
                ["Mondzeichen", ASTRO.moon],
              ] as const
            ).map(([label, value]) => (
              <div key={label} className="flex items-center justify-between">
                <span className="font-sans text-xs text-[#6b6b6b]">{label}</span>
                <span className="font-sans text-sm font-medium text-[#1a1a1a]">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Geburtsenergie */}
        <div className="bg-white rounded-lg border border-[#e5e0d8] px-5 py-5">
          <p className="text-[10px] font-sans font-medium text-[#6b6b6b] tracking-widest uppercase mb-3">
            Geburtsenergie
          </p>
          <div className="space-y-2.5">
            {(
              [
                ["Geburtstag", "19 · 10 · 1"],
                ["Monat", "4 — Struktur"],
                ["Seelenauftrag", "Ausdruck"],
              ] as const
            ).map(([label, value]) => (
              <div key={label} className="flex items-center justify-between">
                <span className="font-sans text-xs text-[#6b6b6b]">{label}</span>
                <span className="font-sans text-sm font-medium text-[#1a1a1a]">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tagesenergie */}
      <div className="bg-white rounded-lg border border-[#e5e0d8] mb-6">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#e5e0d8]">
          <h2 className="font-sans text-sm font-medium text-[#1a1a1a] tracking-wide uppercase">
            Tagesenergie
          </h2>
          {isMaster && (
            <span className="text-[10px] font-sans px-2 py-0.5 bg-[#1a3d4d] text-white rounded-full tracking-wide">
              Meisterzahl
            </span>
          )}
        </div>
        <div className="px-5 py-5 flex gap-8 items-start">
          <div className="shrink-0 text-center">
            <span className="font-display text-6xl text-[#1a3d4d] leading-none">
              {dayNumber}
            </span>
            <p className="font-sans text-xs text-[#6b6b6b] mt-1">{energy.name}</p>
          </div>
          <div className="flex-1">
            <div className="flex gap-2 mb-3 flex-wrap">
              {energy.keywords.map((k) => (
                <span
                  key={k}
                  className="text-[10px] font-sans px-2 py-0.5 bg-[#f5f3ee] text-[#1a3d4d] border border-[#e5e0d8] rounded"
                >
                  {k}
                </span>
              ))}
            </div>
            <p className="font-display text-lg text-[#1a1a1a] leading-snug italic">
              &ldquo;{energy.intention}&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* Lebensbereiche Check-In */}
      <div className="bg-white rounded-lg border border-[#e5e0d8]">
        <div className="px-5 py-4 border-b border-[#e5e0d8]">
          <h2 className="font-sans text-sm font-medium text-[#1a1a1a] tracking-wide uppercase">
            Lebensbereiche — Check-In
          </h2>
        </div>

        <div className="px-5 py-5 space-y-4">
          {AREAS.map((area) => (
            <div key={area.key} className="flex items-center gap-4">
              <span className="font-sans text-sm text-[#1a1a1a] w-44 shrink-0">
                {area.label}
              </span>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((v) => (
                  <button
                    key={v}
                    onClick={() => setArea(area.key, v)}
                    className={`w-6 h-6 rounded-full border transition-colors ${
                      checkIn[area.key] >= v
                        ? "bg-[#1a3d4d] border-[#1a3d4d]"
                        : "border-[#d4d0c8] hover:border-[#1a3d4d]"
                    }`}
                    aria-label={`${area.label}: ${v} von 5`}
                  />
                ))}
              </div>
              <span className="ml-auto font-sans text-xs text-[#6b6b6b] tabular-nums w-8 text-right">
                {checkIn[area.key] > 0 ? `${checkIn[area.key]}/5` : "—"}
              </span>
            </div>
          ))}
        </div>

        {/* Fokus */}
        <div className="mx-5 mb-5 p-4 bg-[#f5f3ee] rounded-md">
          <p className="text-[10px] font-sans font-medium text-[#6b6b6b] tracking-widest uppercase mb-1.5">
            Fokus heute · {focusLabel}
          </p>
          <p className="font-sans text-sm text-[#1a1a1a] leading-relaxed">
            {AREA_INTENTION[focusArea]}
          </p>
        </div>
      </div>
    </div>
  );
}
