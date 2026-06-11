import { NextRequest, NextResponse } from "next/server";

const JARVIS = process.env.JARVIS_URL ?? "http://localhost:8000";

export async function POST(req: NextRequest) {
  let body: { command?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.command?.trim()) {
    return NextResponse.json({ error: "command required" }, { status: 400 });
  }

  try {
    const res = await fetch(`${JARVIS}/speak`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: body.command }),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Jarvis returned ${res.status}` },
        { status: 502 }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Jarvis not reachable" }, { status: 503 });
  }
}
