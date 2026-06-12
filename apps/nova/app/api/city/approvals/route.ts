import { NextRequest, NextResponse } from "next/server";
import { readFile, writeFile, appendFile, mkdir } from "fs/promises";
import path from "path";

// HITL-Approval-Queue. Bürger mit hitl_level=approve legen hier Anfragen ab
// (publish/Geld/Wallet/Vertrag). Heinrich entscheidet Ja/Nein. JSONL-MVP.
// Siehe agents/city/_master/dashboard-spec.md (D3).

const STORE = path.join(process.cwd(), "agents", "city", "_knowledge", "approvals.jsonl");

type Decision = "pending" | "approved" | "rejected";
type Approval = {
  id: string;
  ts: string;
  citizen: string;
  pillar: string;
  action: string;     // was soll freigegeben werden
  detail: string;     // Kurzbeschreibung / Vorschau
  guardrail: string;  // legal-guardrail Ergebnis: PASS|WARN|BLOCK|—
  status: Decision;
  decidedTs: string | null;
};

async function readAll(): Promise<Approval[]> {
  try {
    const raw = await readFile(STORE, "utf8");
    return raw.split("\n").filter((l) => l.trim()).map((l) => JSON.parse(l) as Approval);
  } catch {
    return [];
  }
}

export async function GET(req: NextRequest) {
  const onlyPending = new URL(req.url).searchParams.get("pending") === "1";
  const all = await readAll();
  const list = onlyPending ? all.filter((a) => a.status === "pending") : all;
  list.sort((a, b) => (a.ts < b.ts ? 1 : -1));
  return NextResponse.json({ approvals: list });
}

export async function POST(req: NextRequest) {
  let b: Partial<Approval>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "invalid json" }, { status: 400 }); }
  if (!b.citizen || !b.action) {
    return NextResponse.json({ error: "citizen, action required" }, { status: 400 });
  }
  const a: Approval = {
    id: `ap_${Date.now().toString(36)}`,
    ts: new Date().toISOString(),
    citizen: String(b.citizen),
    pillar: String(b.pillar ?? "infra"),
    action: String(b.action),
    detail: String(b.detail ?? ""),
    guardrail: String(b.guardrail ?? "—"),
    status: "pending",
    decidedTs: null,
  };
  await mkdir(path.dirname(STORE), { recursive: true });
  await appendFile(STORE, JSON.stringify(a) + "\n", "utf8");
  return NextResponse.json({ ok: true, approval: a });
}

export async function PATCH(req: NextRequest) {
  let b: { id?: string; decision?: "approved" | "rejected" };
  try { b = await req.json(); } catch { return NextResponse.json({ error: "invalid json" }, { status: 400 }); }
  if (!b.id || (b.decision !== "approved" && b.decision !== "rejected")) {
    return NextResponse.json({ error: "id + decision(approved|rejected) required" }, { status: 400 });
  }
  const all = await readAll();
  const idx = all.findIndex((a) => a.id === b.id);
  if (idx === -1) return NextResponse.json({ error: "not found" }, { status: 404 });
  all[idx].status = b.decision;
  all[idx].decidedTs = new Date().toISOString();
  await writeFile(STORE, all.map((a) => JSON.stringify(a)).join("\n") + "\n", "utf8");
  return NextResponse.json({ ok: true, approval: all[idx] });
}
