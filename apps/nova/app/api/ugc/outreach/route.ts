import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY_CONTENT });

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { action } = body;

  if (action !== "outreach") {
    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  }

  const { brand, niche, channel, angle, source } = body;
  if (!brand || !niche) {
    return NextResponse.json({ error: "brand und niche sind Pflicht" }, { status: 400 });
  }

  try {
    const msg = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 900,
      messages: [{
        role: "user",
        content: `Du schreibst Cold-Outreach für einen UGC-Video-Dienstleister, der mit AI-generierten "synthetischen Creatorn" (Avatare über alle Altersgruppen) performante TikTok-Shop- & DTC-Ads produziert.

POSITIONIERUNG (ehrlich, nicht verstecken):
- Performance-Ad-Scaling durch synthetische Creator
- Vorteile: keine Ausfälle durch kranke Creator, unendliche Varianten/Iterationen, exakte Skripttreue, ~90% günstiger als klassische Creator-Shootings, in Tagen statt Wochen
- Kein Hype, kein Bullshit. Direkt, konkret, respektvoll.

KONTEXT:
- Brand/Shop: ${brand}
- Nische: ${niche}
- Plattform/Quelle: ${source ?? "—"}
- Kanal: ${channel === "E-Mail" ? "E-Mail (Betreff + Body)" : "kurze DM (max 4-5 Sätze)"}
- Spezifischer Angle (optional): ${angle || "—"}

AUFGABE:
Schreibe EINE einsatzbereite ${channel === "E-Mail" ? "E-Mail (mit Betreffzeile)" : "DM"} auf Deutsch.
- Erste Zeile = personalisierter Aufhänger (zeigt, dass du die Brand/Nische verstehst)
- Konkreter Nutzen + 1 klarer, niedrigschwelliger CTA (z.B. "1 kostenloses Test-Video?")
- ${channel === "E-Mail" ? "60-110 Wörter" : "max 60 Wörter, locker"}
- Keine übertriebenen Versprechen, keine garantierten Zahlen.

Gib NUR den fertigen Text aus, keine Erklärung.`,
      }],
    });

    const content = msg.content[0].type === "text" ? msg.content[0].text : "";
    return NextResponse.json({ content });
  } catch (err) {
    console.error("UGC outreach error:", err);
    return NextResponse.json({ error: "API-Fehler. ANTHROPIC_API_KEY_CONTENT prüfen." }, { status: 500 });
  }
}
