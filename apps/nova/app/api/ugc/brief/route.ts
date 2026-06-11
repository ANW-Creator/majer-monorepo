import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY_CONTENT });

// Werberecht-Guardrail — fest in JEDEN Script-Prompt verankert (nicht optional).
const LEGAL_RULES = `WERBERECHT (Deutsches UWG / HWG / DSGVO) — HARTE REGELN, immer einhalten:
- KEINE Heilversprechen / Health-Claims ("heilt", "gegen Akne", "stoppt Haarausfall", medizinische Wirkung) außer zugelassen.
- KEINE garantierten Ergebnisse oder Gewinn-/Performance-Versprechen ("verdienst X €", "100% Erfolg").
- KEINE irreführenden Vergleiche oder unbelegten Superlative ("das beste/einzige").
- KEINE fremden Markennamen herabsetzen.
- Werbung muss als solche erkennbar bleiben; Erfahrungsberichte realistisch halten.
Wenn der gewünschte Angle dagegen verstößt: formuliere ihn rechtssicher um (z.B. "unterstützt das Hautgefühl" statt "heilt"). Gib NIE ein Script aus, das diese Regeln bricht.`;

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { action } = body;

  try {
    if (action === "analyze-url") return analyzeUrl(body);
    if (action === "script") return makeScript(body);
    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (err) {
    console.error("UGC brief error:", err);
    return NextResponse.json({ error: "API-Fehler. ANTHROPIC_API_KEY_CONTENT prüfen." }, { status: 500 });
  }
}

async function fetchPageText(url: string): Promise<string> {
  try {
    const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 UGC-Studio" }, signal: AbortSignal.timeout(8000) });
    const html = await res.text();
    return html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 3500);
  } catch {
    return "";
  }
}

async function analyzeUrl(body: { url: string; client: string }) {
  if (!body.url) return NextResponse.json({ error: "url ist Pflicht" }, { status: 400 });
  const pageText = await fetchPageText(body.url);

  const msg = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1200,
    messages: [{
      role: "user",
      content: `Du bist UGC-Strategin für TikTok-Shop / DTC-Ads.

KUNDE: ${body.client || "—"}
PRODUKT-URL: ${body.url}
SEITEN-TEXT (Auszug${pageText ? "" : " — leer, arbeite aus URL/Produktname"}):
${pageText || "(nicht abrufbar)"}

Erstelle:
1. usp — der schärfste Verkaufs-USP in 1 Satz.
2. audience — die Kern-Zielgruppe (Demografie + Pain Point), 1 Satz.
3. angles — GENAU 3 unterschiedliche UGC-Hook-Angles. Pro Angle:
   - hook: der gesprochene Opener (0-3 Sek, native TikTok-Sprache, Deutsch)
   - angle: die Story-/Verkaufslogik (1 Satz)
   - ageGroup: passende Avatar-Altersgruppe (eine von "18–24","25–34","35–44","45–54")
   - rationale: warum diese Altersgruppe (kurz)

Antworte NUR als JSON:
{"usp":"...","audience":"...","angles":[{"hook":"...","angle":"...","ageGroup":"...","rationale":"..."}]}`,
    }],
  });

  return parseJson(msg, { usp: "", audience: "", angles: [] });
}

async function makeScript(body: { client: string; product: string; angle: string; ageGroup: string; broll: string }) {
  const msg = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1800,
    messages: [{
      role: "user",
      content: `Du schreibst ein UGC-Werbe-Script (Deutsch) für eine TikTok-Shop / DTC-Ad, gesprochen von einem synthetischen Creator (AI-Avatar).

${LEGAL_RULES}

PRODUKT: ${body.product}
KUNDE: ${body.client}
ANGLE/HOOK: ${body.angle}
AVATAR-ALTERSGRUPPE: ${body.ageGroup}
VERFÜGBARE B-ROLL: ${body.broll || "—"}

ANFORDERUNGEN:
- 20-35 Sekunden gesprochen. Native, authentische Creator-Sprache — NICHT werblich-steif.
- Struktur: Hook (0-3s, Pattern-Interrupt) → Problem/Relatable → Produkt-Demo → konkreter Benefit → CTA.
- Markiere visuelle Schnitte: [BROLL: <welcher Clip>] dort, wo echtes Produkt-Material den Avatar bildschirmfüllend überlagert.
- Captions: extrahiere 5-8 kurze On-Screen-Caption-Phrasen (für animierte Untertitel).
- Prüfe dein eigenes Script gegen die WERBERECHT-Regeln und setze legal.status entsprechend (PASS = sauber, WARN = Grenzfall mit Hinweis, BLOCK = nur falls trotz Umformulierung nicht lösbar).

Antworte NUR als JSON:
{"script":"voller Text mit [BROLL: ...]-Markern","legal":{"status":"PASS|WARN|BLOCK","note":"kurz"},"captions":["...","..."]}`,
    }],
  });

  return parseJson(msg, { script: "", legal: { status: "WARN", note: "Parse-Fehler" }, captions: [] });
}

function parseJson(msg: Anthropic.Message, fallback: object) {
  const raw = msg.content[0].type === "text" ? msg.content[0].text : "{}";
  try {
    const m = raw.match(/\{[\s\S]*\}/);
    return NextResponse.json(JSON.parse(m?.[0] ?? "{}"));
  } catch {
    return NextResponse.json(fallback);
  }
}
