import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir, readdir, readFile } from "fs/promises";
import path from "path";

// JarvisVault-Persistenz für UGC (Markdown + State-Frontmatter). Muster: content/ideas/route.ts.
const VAULT = "/Users/heinrich/Documents/JarvisVault/UGC";
const TEAM_KEY = process.env.CONTENT_TEAM_API_KEY;

type Collection = "Clients" | "Briefs" | "Renders" | "Portfolio";
const COLLECTIONS: Collection[] = ["Clients", "Briefs", "Renders", "Portfolio"];

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9äöü]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
}

function toFrontmatter(obj: Record<string, unknown>): string {
  const lines = Object.entries(obj).map(([k, v]) =>
    `${k}: ${typeof v === "string" ? v : JSON.stringify(v)}`
  );
  return `---\n${lines.join("\n")}\n---\n`;
}

// Auth nur erzwingen, wenn ein Key konfiguriert ist (Phase 1).
function authed(req: NextRequest): boolean {
  if (!TEAM_KEY) return true;
  return req.headers.get("x-api-key") === TEAM_KEY;
}

export async function GET(req: NextRequest) {
  if (!authed(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const col = (req.nextUrl.searchParams.get("collection") as Collection) || "Clients";
  if (!COLLECTIONS.includes(col)) return NextResponse.json({ error: "bad collection" }, { status: 400 });

  const dir = path.join(VAULT, col);
  try {
    const files = await readdir(dir);
    const items = await Promise.all(
      files.filter(f => f.endsWith(".md")).map(async f => ({
        file: f,
        content: await readFile(path.join(dir, f), "utf-8"),
      }))
    );
    return NextResponse.json({ items });
  } catch {
    return NextResponse.json({ items: [] });
  }
}

export async function POST(req: NextRequest) {
  if (!authed(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const { collection, name, meta, markdown } = body as {
    collection: Collection; name: string; meta?: Record<string, unknown>; markdown?: string;
  };

  if (!COLLECTIONS.includes(collection) || !name) {
    return NextResponse.json({ error: "collection und name sind Pflicht" }, { status: 400 });
  }

  const dir = path.join(VAULT, collection);
  await mkdir(dir, { recursive: true });
  const file = `${slugify(name)}.md`;
  const fm = toFrontmatter({ id: slugify(name), updated: new Date().toISOString(), ...(meta || {}) });
  const content = `${fm}\n# ${name}\n\n${markdown || ""}\n`;
  await writeFile(path.join(dir, file), content, "utf-8");

  return NextResponse.json({ ok: true, file: `${collection}/${file}` });
}
