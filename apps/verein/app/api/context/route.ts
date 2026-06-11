import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const MONOREPO_ROOT = path.join(process.cwd(), "..", "..");
const CONTEXT_DIR = path.resolve(MONOREPO_ROOT, "context");
const DOCS_DIR = path.resolve(MONOREPO_ROOT, "Verein Digitale Bildung und Medienkompetenzen");
const DECISIONS_FILE = path.resolve(MONOREPO_ROOT, "decisions", "log.md");
const RECHERCHE_DIR = path.resolve(MONOREPO_ROOT, "references", "recherche-2026");

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const file = searchParams.get("file");
  const section = searchParams.get("section");

  if (section === "decisions") {
    try {
      const content = fs.readFileSync(DECISIONS_FILE, "utf-8");
      return NextResponse.json({ content, file: "decisions/log.md" });
    } catch {
      return NextResponse.json({ content: "", file: "decisions/log.md" });
    }
  }

  if (section === "recherche") {
    try {
      const files = fs.readdirSync(RECHERCHE_DIR).filter((f) => f.endsWith(".md"));
      const items = files.map((f) => ({
        name: f,
        href: `/api/context?file=recherche-2026/${f}`,
      }));
      return NextResponse.json({ files: items });
    } catch {
      return NextResponse.json({ files: [] });
    }
  }

  if (!file) {
    // List all context files
    try {
      const files = fs.readdirSync(CONTEXT_DIR).filter((f) => f.endsWith(".md"));
      return NextResponse.json({ files });
    } catch {
      return NextResponse.json({ files: [] });
    }
  }

  // Validate: only allow files within context/, docs/, or references/recherche-2026/
  const isRecherche = file.startsWith("recherche-2026/");
  const isDocs = file.startsWith("docs/");
  const resolvedPath = isRecherche
    ? path.resolve(RECHERCHE_DIR, file.replace("recherche-2026/", ""))
    : isDocs
      ? path.resolve(DOCS_DIR, file.replace("docs/", ""))
      : path.resolve(CONTEXT_DIR, file);

  const allowedBase = isRecherche ? RECHERCHE_DIR : isDocs ? DOCS_DIR : CONTEXT_DIR;
  if (!resolvedPath.startsWith(allowedBase)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const content = fs.readFileSync(resolvedPath, "utf-8");
    const stats = fs.statSync(resolvedPath);
    return NextResponse.json({ content, file, lastModified: stats.mtime });
  } catch {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }
}
