import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY_CONTENT });

export async function POST(req: NextRequest) {
  const { url, transcript, platforms } = await req.json();

  const input = transcript?.trim() || `YouTube Video: ${url}`;
  if (input.length < 30) {
    return NextResponse.json({ error: "Transcript oder URL benötigt" }, { status: 400 });
  }

  try {
    const msg = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 4096,
      messages: [{
        role: "user",
        content: `Du bist ein Social-Media-Repurposing-Experte für den deutschen Markt.

Nische: KI/Automation + Trading + Jungunternehmer
Creator: Heinrich Majer (21, direkter Stil, kein Lifestyle-Bullshit, "ich baue das gerade")

INPUT:
${input.substring(0, 3000)}

Erstelle folgende Outputs als JSON (nur Plattformen aus diesem Array: ${JSON.stringify(platforms)}):

{
  "linkedin": "LinkedIn Post (professionell aber menschlich, Hook + 3-5 Sätze + Learnings + Hashtags)",
  "twitter": "Twitter/X Thread (Tweet 1: Hook\\n\\nTweet 2: Context\\n\\nTweet 3-7: Steps\\n\\nTweet 8: CTA)",
  "instagram": "Instagram Caption (Story-driven, persönlich + 10-15 Hashtags am Ende)",
  "shortform": "Short Form Script (60-90s, [TIMESTAMP 00:00] [ENERGY: up] Markers)"
}

Nur die angeforderten Plattformen ausgeben. Direkt, kein Lifestyle-Bullshit.`
      }],
    });

    const raw = msg.content[0].type === "text" ? msg.content[0].text : "{}";
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    return NextResponse.json(JSON.parse(jsonMatch?.[0] ?? "{}"));
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "API-Fehler" }, { status: 500 });
  }
}
