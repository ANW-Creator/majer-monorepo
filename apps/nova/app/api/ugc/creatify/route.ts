import { NextRequest, NextResponse } from "next/server";

// Creatify-Proxy (Keys bleiben server-side). Aurora-Modell, audio_url-Input für beste Lippensync.
// Auth: X-API-ID / X-API-KEY (aus Creatify Settings). Lipsync kostet 5 Credits / 30s.
const API_ID = process.env.CREATIFY_API_ID;
const API_KEY = process.env.CREATIFY_API_KEY;
const BASE = "https://api.creatify.ai/api";

function headers() {
  return { "X-API-ID": API_ID!, "X-API-KEY": API_KEY!, "Content-Type": "application/json" };
}

// Altersgruppe → Creatify-avatar_id. Phase 1: echte IDs nach "Sync" eintragen (ENV als JSON).
function avatarForAge(ageGroup: string): string | undefined {
  try {
    const map = JSON.parse(process.env.CREATIFY_AVATAR_MAP || "{}");
    return map[ageGroup];
  } catch {
    return undefined;
  }
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { action } = body;

  if (!API_ID || !API_KEY) {
    return NextResponse.json({ error: "Phase 1: CREATIFY_API_ID / CREATIFY_API_KEY nicht gesetzt." }, { status: 400 });
  }

  try {
    if (action === "list-personas") return listPersonas();
    if (action === "lipsync") return lipsync(body);
    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (err) {
    console.error("UGC creatify error:", err);
    return NextResponse.json({ error: "Creatify-Aufruf fehlgeschlagen." }, { status: 500 });
  }
}

async function listPersonas() {
  const res = await fetch(`${BASE}/personas/`, { headers: headers() });
  if (!res.ok) return NextResponse.json({ error: `Creatify ${res.status}` }, { status: 502 });
  const data = await res.json();
  const personas = (Array.isArray(data) ? data : data.results ?? []).map((p: { id: string; name?: string }) => ({
    id: String(p.id),
    name: p.name ?? "Avatar",
  }));
  return NextResponse.json({ personas });
}

async function lipsync(body: { audioUrl: string; ageGroup: string; avatarId?: string }) {
  const avatarId = body.avatarId || avatarForAge(body.ageGroup);
  if (!body.audioUrl) return NextResponse.json({ error: "audioUrl ist Pflicht" }, { status: 400 });
  if (!avatarId) return NextResponse.json({ error: `Kein Avatar für Altersgruppe ${body.ageGroup}. CREATIFY_AVATAR_MAP setzen.` }, { status: 400 });

  // Task anlegen — Aurora-Modell, 9:16, Audio-getrieben.
  const createRes = await fetch(`${BASE}/lipsyncs/`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({
      audio_url: body.audioUrl,
      creator: avatarId,
      aspect_ratio: "9x16",
      model: "aurora",
    }),
  });
  if (!createRes.ok) return NextResponse.json({ error: `Creatify create ${createRes.status}: ${await createRes.text()}` }, { status: 502 });
  const task = await createRes.json();
  const id = task.id;

  // Poll (begrenzt — Produktion sollte Webhook nutzen).
  for (let i = 0; i < 12; i++) {
    await new Promise(r => setTimeout(r, 4000));
    const poll = await fetch(`${BASE}/lipsyncs/${id}/`, { headers: headers() });
    const p = await poll.json();
    if (p.status === "done" || p.output) {
      return NextResponse.json({ videoUrl: p.output, taskId: id });
    }
    if (p.status === "failed" || p.status === "error") {
      return NextResponse.json({ error: `Creatify-Render fehlgeschlagen (${id})` }, { status: 502 });
    }
  }
  // Noch nicht fertig — taskId zurückgeben, später nachpollen.
  return NextResponse.json({ pending: true, taskId: id, error: "Render läuft noch — Task-ID gespeichert, später abrufen." });
}
