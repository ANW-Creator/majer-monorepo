import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY_CONTENT });

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { action } = body;

  try {
    if (action === "research") {
      return handleResearch(body.topic);
    }
    if (action === "script") {
      return handleScript(body.project, body.research);
    }
    if (action === "legal") {
      return handleLegal(body.script);
    }
    if (action === "titles") {
      return handleTitles(body.project, body.script);
    }
    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (err) {
    console.error("Content API error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

// ── Research ──────────────────────────────────────────────────────────────────

async function handleResearch(topic: string) {
  const msg = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1024,
    messages: [{
      role: "user",
      content: `Du bist ein YouTube-Content-Researcher für den deutschen Markt, Nische: KI/Automation + Trading + Jungunternehmer.

Thema: "${topic}"

Analysiere kurz:
1. Content Gaps — Was wird zu diesem Thema noch NICHT gezeigt (besonders im deutschen Raum)?
2. Zielgruppen-Pain Points — Was frustriert die Zuschauer bei diesem Thema?
3. Top-Konkurrenten — Wer macht ähnliches? Was performen sie gut?
4. Positionierungs-Empfehlung — Wie sollte Heinrich sich zu diesem Thema positionieren?

Formatiere als Markdown. Sei konkret und direkt. Kein Bullshit.`
    }],
  });

  const content = msg.content[0].type === "text" ? msg.content[0].text : "";
  return NextResponse.json({ content });
}

// ── Script ────────────────────────────────────────────────────────────────────

async function handleScript(project: { topic: string; hookType: string; targetLength: number; coreMessage: string; energyLevel: number }, research: string) {
  const hookInstructions: Record<string, string> = {
    "pattern-interrupt": "Beginne mit: 'Vor [X] Monaten habe ich [Y Stunden] gebraucht um [Aufgabe] zu erledigen. Heute sind es [weniger]. [Tool/Methode]. Die zeig ich dir jetzt Zeile für Zeile.'",
    "bold-claim":        "Beginne mit: 'Jeder erklärt dir [Thema] falsch. Ich mache das seit [Zeit] als [andere Anwendung]. In diesem Video kriegst du das komplette Setup.'",
    "story":             "Beginne mit: 'Ich saß an einem [Wochentag] und habe [Aufgabe] manuell erledigt. Wieder. Da habe ich [Tool] aufgemacht [...]. Drei Monate später läuft daraus mein [System].'",
    "question":          "Beginne mit: 'Was wäre, wenn du nach jedem [X] nicht mehr [Y] brauchst, sondern [Z]? Ohne neues Tool. Ich zeig dir mein komplettes Setup.'",
  };

  const prompt = `Du bist Script-Writer für Heinrich Majer's YouTube-Kanal (Deutsch).

TONALITÄT: Kein Lifestyle-Bullshit. "Ich baue das gerade. Schau zu." Progress-not-Perfection. Einfache Sprache. Direkt.

HOOK-TYP: ${project.hookType}
${hookInstructions[project.hookType] || ""}

THEMA: ${project.topic}
KERN-AUSSAGE (einmal am Anfang, zweimal in der Mitte, einmal am Ende wiederholen): ${project.coreMessage}
ZIEL-LÄNGE: ${project.targetLength} Minuten
ENERGIE-LEVEL heute: ${project.energyLevel}/10

RECHERCHE:
${research}

ERSTELLE:
1. Drei HOOK OPTIONS (als JSON Array):
   - pattern-interrupt version
   - bold-claim version
   - question version

2. FULL SCRIPT mit diesen Markers:
   [TIMESTAMP 00:00] [ENERGY: up]
   [B-ROLL: Beschreibung]
   [SCREEN: Was zu zeigen ist]
   [TIMESTAMP 00:30] [ENERGY: calm]

   Struktur: Hook (0:00-0:30) → Credibility (0:30-1:00) → Problem (1:00-2:00) → Bridge (2:00-2:30) → Value-Blocks → Proof → Kern-Aussage wiederholen → CTA

Antworte als JSON:
{
  "hookOptions": [{"type": "...", "text": "..."}, ...],
  "script": "vollständiges script mit markers..."
}`;

  const msg = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    messages: [{ role: "user", content: prompt }],
  });

  const raw = msg.content[0].type === "text" ? msg.content[0].text : "{}";

  try {
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    const data = JSON.parse(jsonMatch?.[0] ?? "{}");
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({
      hookOptions: [{ type: "generated", text: raw.substring(0, 200) }],
      script: raw,
    });
  }
}

// ── Legal Check ───────────────────────────────────────────────────────────────

async function handleLegal(script: string) {
  const msg = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1024,
    messages: [{
      role: "user",
      content: `Du bist ein Legal & Privacy Guardrail für YouTube-Content (Deutsches Recht, DSGVO).

Prüfe dieses Script auf GENAU diese 10 Punkte:
1. Echte Kundennamen (direkt oder impliziert)
2. Firmeninterna (Zahlen, Verträge, interne Prozesse)
3. Explizite Finanzberatung ("kaufe X", "investiere in Y")
4. Unrealistische Performance-Versprechen ohne Disclaimer
5. DSGVO: Personenbezogene Daten Dritter
6. Aussagen die als Rechtsberatung interpretiert werden könnten
7. Offene Trading-Positionen oder market-sensitive Information
8. Details aus Trading-Systemen/Agenten (Paperclip, etc.)
9. Namentlich negative Aussagen über Konkurrenten
10. Gesundheits- oder Wellness-Versprechen

SCRIPT:
${script.substring(0, 3000)}

Antworte als JSON:
{
  "status": "PASS" | "WARN" | "BLOCK",
  "issues": [
    {
      "point": "Punkt-Name",
      "quote": "direkt-zitat aus script",
      "recommendation": "was ändern"
    }
  ]
}

PASS wenn keine Punkte getriggert. WARN wenn Heinrich entscheiden kann. BLOCK wenn Änderung Pflicht.`
    }],
  });

  const raw = msg.content[0].type === "text" ? msg.content[0].text : "{}";
  try {
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    return NextResponse.json(JSON.parse(jsonMatch?.[0] ?? "{}"));
  } catch {
    return NextResponse.json({ status: "WARN", issues: [{ point: "Parse-Fehler", quote: "", recommendation: "API-Antwort konnte nicht geparst werden" }] });
  }
}

// ── Titles ────────────────────────────────────────────────────────────────────

async function handleTitles(project: { topic: string; coreMessage: string }, script: string) {
  const msg = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1024,
    messages: [{
      role: "user",
      content: `Generiere 3 YouTube-Titel für dieses Video (Deutsche Zielgruppe, KI/Automation Nische):

THEMA: ${project.topic}
KERN-AUSSAGE: ${project.coreMessage}
SCRIPT-AUSZUG: ${script.substring(0, 500)}

Regeln:
- Unter 65 Zeichen
- Kein Clickbait ohne Substanz
- Mix aus: Zahlen/Spezifika + Neugier + Nutzen
- Kein englisch außer etablierte Begriffe (Claude Code, n8n, etc.)

Antworte als JSON:
{
  "titles": [
    {
      "title": "Titel hier",
      "analysis": "Warum dieser Titel funktioniert (1-2 Sätze)",
      "score": 8
    }
  ]
}`
    }],
  });

  const raw = msg.content[0].type === "text" ? msg.content[0].text : "{}";
  try {
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    return NextResponse.json(JSON.parse(jsonMatch?.[0] ?? "{}"));
  } catch {
    return NextResponse.json({ titles: [{ title: project.topic, analysis: "Fallback-Titel", score: 5 }] });
  }
}
