import { NextResponse } from "next/server";
import { readFile, readdir } from "fs/promises";
import path from "path";

// Liest die Agent-City-Manifeste + pillars.json + Event-Bus und liefert die
// Bürger-Liste für das Dashboard-Grid. Reine Lese-API (file-based, Muster: api/ugc).
// cwd = apps/nova (next dev --port 3002).

const CITY_DIR = path.join(process.cwd(), "agents", "city");
const PILLARS_PATH = path.join(CITY_DIR, "_master", "pillars.json");
const EVENTS_PATH = path.join(CITY_DIR, "_knowledge", "events.jsonl");

type PillarKey = "verein" | "commercial" | "trading" | "infra";

type Citizen = {
  id: string;
  name: string;
  pillar: PillarKey;
  source: string;
  status: string; // letzter Event-Status oder "geplant"
  lastEvent: string | null;
  lastTs: string | null;
};

type CityEvent = {
  ts: string;
  citizen: string;
  pillar: string;
  type: string;
  status: string;
  msg: string;
};

function saeuleToPillar(s: string): PillarKey {
  const t = s.toLowerCase();
  if (t.startsWith("verein")) return "verein";
  if (t.startsWith("commercial")) return "commercial";
  if (t.startsWith("infra")) return "infra";
  return "trading";
}

function slugFromFile(file: string): string {
  // "01_insider-routines.md" -> "insider-routines"
  return file.replace(/^\d+_/, "").replace(/\.md$/, "");
}

async function readEvents(): Promise<CityEvent[]> {
  try {
    const raw = await readFile(EVENTS_PATH, "utf8");
    return raw
      .split("\n")
      .filter((l) => l.trim())
      .map((l) => JSON.parse(l) as CityEvent);
  } catch {
    return [];
  }
}

function latestEventFor(id: string, events: CityEvent[]): CityEvent | null {
  const mine = events.filter((e) => e.citizen === id);
  if (mine.length === 0) return null;
  return mine.reduce((a, b) => (a.ts >= b.ts ? a : b));
}

export async function GET() {
  const events = await readEvents();

  // Säulen-Spalten aus pillars.json
  let pillars: Record<string, { label: string; lead: string }> = {};
  try {
    const pj = JSON.parse(await readFile(PILLARS_PATH, "utf8"));
    pillars = pj.pillars ?? {};
  } catch {
    pillars = {};
  }

  // Bürger aus den Manifesten 01–11 (00 Index, 12 Meta auslassen)
  const citizens: Citizen[] = [];
  let files: string[] = [];
  try {
    files = (await readdir(CITY_DIR)).filter((f) => /^\d\d_.*\.md$/.test(f));
  } catch {
    files = [];
  }

  for (const file of files.sort()) {
    const nn = file.slice(0, 2);
    if (nn === "00" || nn === "12") continue;
    const full = path.join(CITY_DIR, file);
    let content = "";
    try {
      content = await readFile(full, "utf8");
    } catch {
      continue;
    }
    const titleMatch = content.match(/^#\s*\d+\s*[—-]\s*(.+)$/m);
    const saeuleMatch = content.match(/^-\s*\*\*Säule:\*\*\s*(.+)$/m);
    const id = slugFromFile(file);
    const name = titleMatch ? titleMatch[1].trim() : id;
    const pillar = saeuleToPillar(saeuleMatch ? saeuleMatch[1] : "trading");
    const ev = latestEventFor(id, events);
    citizens.push({
      id,
      name,
      pillar,
      source: file,
      status: ev?.status ?? "geplant",
      lastEvent: ev?.msg ?? null,
      lastTs: ev?.ts ?? null,
    });
  }

  // Synthetische Orchestrator-Bürger (Skelette existieren in _master/social)
  const syntheticBase: { id: string; name: string; pillar: PillarKey; source: string }[] = [
    { id: "master-orchestrator", name: "Master-Orchestrator", pillar: "infra", source: "_master/orchestrator.md" },
    { id: "social-orchestrator", name: "Social-Orchestrator", pillar: "commercial", source: "social/orchestrator.md" },
  ];
  const synthetic: Citizen[] = syntheticBase.map((c) => {
    const ev = latestEventFor(c.id, events);
    return { ...c, status: ev?.status ?? "geplant", lastEvent: ev?.msg ?? null, lastTs: ev?.ts ?? null };
  });

  // dual-use Bürger sind quarantänisiert (_REVIEW), nicht im normalen Grid.
  const QUARANTINE = new Set(["airdrop-farm"]);
  const quarantined = citizens.filter((c) => QUARANTINE.has(c.id));

  // Zusammenführen, nach id deduplizieren (synthetische Orchestrator gewinnen),
  // Quarantäne rausfiltern.
  const seen = new Set<string>();
  const merged: Citizen[] = [];
  for (const c of [...synthetic, ...citizens]) {
    if (QUARANTINE.has(c.id) || seen.has(c.id)) continue;
    seen.add(c.id);
    merged.push(c);
  }

  return NextResponse.json({ pillars, citizens: merged, quarantine: quarantined });
}
