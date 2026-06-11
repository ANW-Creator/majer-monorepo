import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { mkdir } from "fs/promises";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

const FPS = 30;
const OUT_DIR = path.join(process.cwd(), "public", "ugc-renders");
const ENTRY = path.join(process.cwd(), "remotion", "index.ts");

function parseUrls(s: string): string[] {
  if (!s) return [];
  return s.split(/[\s,]+/).filter(u => /^https?:\/\//.test(u));
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { avatarVideoUrl, broll, captions, brand, durationSeconds } = body as {
    avatarVideoUrl: string; broll: string; captions: string[]; brand: string; durationSeconds?: number;
  };

  if (!avatarVideoUrl) {
    return NextResponse.json({ error: "Phase 1: avatarVideoUrl (Creatify-Roh-Clip) fehlt." }, { status: 400 });
  }

  const caps = Array.isArray(captions) ? captions : [];
  const seconds = durationSeconds && durationSeconds > 0 ? durationSeconds : Math.max(20, caps.length * 3);
  const durationInFrames = Math.round(seconds * FPS);

  const inputProps = {
    avatarVideoUrl,
    brollClips: parseUrls(broll),
    captions: caps,
    brand: brand || "Brand",
    durationInFrames,
  };

  try {
    // Dynamisch laden — hält die schweren Render-Deps aus dem Build-Trace.
    const { bundle } = await import("@remotion/bundler");
    const { selectComposition, renderMedia } = await import("@remotion/renderer");

    const serveUrl = await bundle({ entryPoint: ENTRY });
    const composition = await selectComposition({ serveUrl, id: "UgcVideo", inputProps });

    await mkdir(OUT_DIR, { recursive: true });
    const file = `final-${Date.now()}.mp4`;
    const outputLocation = path.join(OUT_DIR, file);

    await renderMedia({ serveUrl, composition, codec: "h264", outputLocation, inputProps });

    const origin = req.nextUrl.origin;
    return NextResponse.json({ finalUrl: `${origin}/ugc-renders/${file}` });
  } catch (err) {
    console.error("UGC assemble error:", err);
    return NextResponse.json({ error: `Remotion-Render fehlgeschlagen: ${(err as Error).message}` }, { status: 500 });
  }
}
