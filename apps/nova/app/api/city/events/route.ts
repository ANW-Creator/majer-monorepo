import { NextRequest, NextResponse } from "next/server";
import { readFile, appendFile, mkdir } from "fs/promises";
import path from "path";

// Event-Bus des Agent-City: append-only JSONL. GET = letzte N Events, POST = ein Event anhängen.
// MVP; spätere Variante = Pocketbase-Collection city_events (siehe _master/dashboard-spec.md).

const EVENTS_PATH = path.join(process.cwd(), "agents", "city", "_knowledge", "events.jsonl");

type CityEvent = {
  ts: string;
  citizen: string;
  pillar: string;
  type: string;
  status: string;
  msg: string;
};

export async function GET(req: NextRequest) {
  const limit = Number(new URL(req.url).searchParams.get("limit") ?? "50");
  try {
    const raw = await readFile(EVENTS_PATH, "utf8");
    const events = raw
      .split("\n")
      .filter((l) => l.trim())
      .map((l) => JSON.parse(l) as CityEvent)
      .sort((a, b) => (a.ts < b.ts ? 1 : -1))
      .slice(0, Math.max(1, Math.min(500, limit)));
    return NextResponse.json({ events });
  } catch {
    return NextResponse.json({ events: [] });
  }
}

export async function POST(req: NextRequest) {
  let body: Partial<CityEvent>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }
  if (!body.citizen || !body.pillar || !body.status) {
    return NextResponse.json({ error: "citizen, pillar, status required" }, { status: 400 });
  }
  const ev: CityEvent = {
    ts: new Date().toISOString(),
    citizen: String(body.citizen),
    pillar: String(body.pillar),
    type: String(body.type ?? "info"),
    status: String(body.status),
    msg: String(body.msg ?? ""),
  };
  await mkdir(path.dirname(EVENTS_PATH), { recursive: true });
  await appendFile(EVENTS_PATH, JSON.stringify(ev) + "\n", "utf8");
  return NextResponse.json({ ok: true, event: ev });
}
