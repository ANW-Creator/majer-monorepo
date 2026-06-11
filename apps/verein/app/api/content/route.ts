import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { getPocketbase, type ContentType } from "@/lib/pocketbase";
import fs from "fs";
import path from "path";

const VOICE_FILE = path.join(process.cwd(), "..", "..", "context", "voice.md");

function loadVoiceContext(): string {
  try {
    return fs.readFileSync(VOICE_FILE, "utf-8");
  } catch {
    return "";
  }
}

const TYPE_INSTRUCTIONS: Record<ContentType, string> = {
  short: "Schreibe ein kurzes Video-Skript (60-90 Sekunden gesprochen). Direkt, kein Intro, kein Outro-CTA außer dem Kant-Zitat. Maximal 200 Wörter.",
  long: "Schreibe ein langes Video-Skript (8-12 Minuten gesprochen). Kurze Professionalitäts-Einleitung, dann direkt zur Sache. Strukturiert mit Abschnitten.",
  post: "Schreibe einen Social-Media-Post (Instagram/LinkedIn). Maximal 300 Zeichen für die erste Zeile (Hook), dann Absatz, dann 3-5 relevante Tags. Keine Emojis.",
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, type, idea }: { title: string; type: ContentType; idea: string } = body;

    if (!title || !type || !idea) {
      return NextResponse.json({ error: "title, type und idea sind erforderlich" }, { status: 400 });
    }

    const voiceContext = loadVoiceContext();
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    const systemPrompt = `Du bist der Content-Assistent von MAJER Digitale Bildung. Du schreibst im Stil von Heinrich Majer.

STIMME UND STIL:
${voiceContext}

ABSOLUTE REGELN:
- Keine Emojis, in keinem Kontext
- Kein NGO-Marketing ("gemeinsam für eine bessere Welt")
- Direkter, ehrlicher Ton — keine Soft-Hedge-Formulierungen
- Abschluss-CTA wenn Video: "Habe Mut, dich deines Verstandes zu bedienen." — kein Verkaufs-CTA
- Hochdeutsch, klar strukturiert`;

    const userPrompt = `Thema: ${title}

Idee/Kontext: ${idea}

Format: ${TYPE_INSTRUCTIONS[type]}`;

    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1500,
      messages: [{ role: "user", content: userPrompt }],
      system: systemPrompt,
    });

    const script =
      message.content[0].type === "text" ? message.content[0].text : "";

    // Save to Pocketbase
    let savedId: string | null = null;
    try {
      const pb = getPocketbase();
      const record = await pb.collection("content_items").create({
        title,
        type,
        script,
        status: "draft",
      });
      savedId = record.id;
    } catch {
      // PB not available — return script without saving
    }

    return NextResponse.json({ script, id: savedId }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Fehler bei der Skript-Generierung" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const pb = getPocketbase();
    const records = await pb.collection("content_items").getFullList({
      sort: "-created",
    });
    return NextResponse.json({ items: records });
  } catch {
    return NextResponse.json({ items: [], error: "Pocketbase nicht verbunden" });
  }
}
