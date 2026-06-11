import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

// ElevenLabs TTS → mp3 in public/ugc-renders. Phase 1: ELEVENLABS_API_KEY (Starter $5/mo = Kommerz-Rechte).
const ELEVEN_KEY = process.env.ELEVENLABS_API_KEY;
const DEFAULT_VOICE = process.env.ELEVENLABS_VOICE_ID || "21m00Tcm4TlvDq8ikWAM"; // Rachel (Default-Platzhalter)
const OUT_DIR = path.join(process.cwd(), "public", "ugc-renders");

// Sprech-Text aus Script ziehen: [BROLL:...]-Marker & leere Zeilen entfernen.
function spokenText(script: string): string {
  return script
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export async function POST(req: NextRequest) {
  const { text, voiceId } = await req.json();
  if (!text) return NextResponse.json({ error: "text ist Pflicht" }, { status: 400 });
  if (!ELEVEN_KEY) {
    return NextResponse.json({ error: "Phase 1: ELEVENLABS_API_KEY nicht gesetzt." }, { status: 400 });
  }

  const clean = spokenText(text).slice(0, 2500);
  const voice = voiceId || DEFAULT_VOICE;

  try {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}`, {
      method: "POST",
      headers: { "xi-api-key": ELEVEN_KEY, "Content-Type": "application/json", Accept: "audio/mpeg" },
      body: JSON.stringify({
        text: clean,
        model_id: "eleven_multilingual_v2",
        voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.5 },
      }),
    });

    if (!res.ok) {
      return NextResponse.json({ error: `ElevenLabs ${res.status}: ${await res.text()}` }, { status: 502 });
    }

    const buf = Buffer.from(await res.arrayBuffer());
    await mkdir(OUT_DIR, { recursive: true });
    const file = `audio-${Date.now()}.mp3`;
    await writeFile(path.join(OUT_DIR, file), buf);

    // Öffentliche URL (für Creatify audio_url muss sie extern erreichbar sein → Phase 1: über Domain/Tunnel ausliefern).
    const origin = req.nextUrl.origin;
    return NextResponse.json({ audioUrl: `${origin}/ugc-renders/${file}` });
  } catch (err) {
    console.error("UGC voice error:", err);
    return NextResponse.json({ error: "ElevenLabs-Aufruf fehlgeschlagen." }, { status: 500 });
  }
}
