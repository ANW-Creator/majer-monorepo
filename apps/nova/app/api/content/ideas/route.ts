import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

const VAULT_PATH = "/Users/heinrich/Documents/JarvisVault/Content-Studio/Ideas";
const TEAM_API_KEY = process.env.CONTENT_TEAM_API_KEY;

export async function POST(req: NextRequest) {
  // Auth
  const apiKey = req.headers.get("x-api-key");
  if (!TEAM_API_KEY || apiKey !== TEAM_API_KEY) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { title, description, referenceUrl } = body;

  if (!title || typeof title !== "string") {
    return NextResponse.json({ error: "title is required" }, { status: 400 });
  }

  const date = new Date().toISOString().split("T")[0];
  const slug = title.toLowerCase().replace(/[^a-z0-9äöü]+/g, "-").slice(0, 50);
  const filename = `${date}-${slug}.md`;

  const content = `# ${title}

Eingereicht: ${new Date().toLocaleString("de-DE")}

## Beschreibung
${description ?? "—"}

## Referenz
${referenceUrl ?? "—"}

## Status
Neu — noch nicht bewertet
`;

  await mkdir(VAULT_PATH, { recursive: true });
  await writeFile(path.join(VAULT_PATH, filename), content, "utf-8");

  return NextResponse.json({ ok: true, file: filename });
}
