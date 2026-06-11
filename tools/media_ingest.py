#!/usr/bin/env python3
"""
Media-Ingest: Lädt Social-Media-Videos (TikTok, Instagram, YouTube) via yt-dlp,
extrahiert Metadaten + Transkript und legt eine Analyse-Note im Obsidian-Vault
(40-Vorbilder/) an. Die qualitative Analyse (Hook, Format, CTA) füllt Claude
nach dem Ingest — siehe .claude/skills/media-ingest/SKILL.md.

Usage:
    python3 tools/media_ingest.py <url>
    python3 tools/media_ingest.py <url> --no-download      # nur Metadaten + Transkript
    python3 tools/media_ingest.py <url> --cookies-browser chrome   # für Instagram-Login

Transkript-Quellen in dieser Reihenfolge:
    1. Untertitel / Auto-Captions via yt-dlp
    2. faster-whisper (falls installiert: pip3 install faster-whisper)
    3. Hinweis in der Note, dass kein Transkript verfügbar ist
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from datetime import date
from pathlib import Path

try:
    import yt_dlp
except ImportError:
    print("FEHLER: yt-dlp nicht installiert. Fix: pip3 install yt-dlp")
    sys.exit(1)

REPO_ROOT = Path(__file__).resolve().parent.parent
MEDIA_DIR = REPO_ROOT / ".tmp" / "media"
TOOLS_CONFIG = REPO_ROOT / "tools" / "config.json"
VORBILDER_SUBFOLDER = json.loads(TOOLS_CONFIG.read_text()).get("vorbilder_subfolder", "40-Vorbilder")


def vault_path() -> Path:
    config = json.loads(TOOLS_CONFIG.read_text())
    return Path(config["obsidian_vault_path"])


def detect_platform(url: str) -> str:
    if "tiktok.com" in url:
        return "tiktok"
    if "instagram.com" in url:
        return "instagram"
    if "youtube.com" in url or "youtu.be" in url:
        return "youtube"
    return "other"


def slugify(text: str, max_len: int = 50) -> str:
    text = re.sub(r"[^\w\s-]", "", text, flags=re.UNICODE)
    text = re.sub(r"\s+", "-", text.strip())
    return text[:max_len].strip("-").lower() or "ohne-titel"


def clean_vtt(vtt_text: str) -> str:
    """Strip VTT headers, timestamps, tags and duplicate lines."""
    lines = []
    seen_prev = None
    for raw in vtt_text.splitlines():
        line = raw.strip()
        if (
            not line
            or line.startswith(("WEBVTT", "Kind:", "Language:", "NOTE"))
            or "-->" in line
            or re.match(r"^\d+$", line)
        ):
            continue
        line = re.sub(r"<[^>]+>", "", line)
        if line and line != seen_prev:
            lines.append(line)
            seen_prev = line
    return "\n".join(lines)


def fetch(url: str, download: bool, cookies_browser: str | None) -> dict:
    MEDIA_DIR.mkdir(parents=True, exist_ok=True)
    opts = {
        "outtmpl": str(MEDIA_DIR / "%(extractor_key)s_%(id)s_%(title).50s.%(ext)s"),
        "format": "best[height<=720]/best",
        "writesubtitles": True,
        "writeautomaticsub": True,
        "subtitleslangs": ["de", "en", "de-orig", "en-orig"],
        "subtitlesformat": "vtt",
        "skip_download": not download,
        "quiet": True,
        "no_warnings": True,
    }
    if cookies_browser:
        opts["cookiesfrombrowser"] = (cookies_browser,)
    with yt_dlp.YoutubeDL(opts) as ydl:
        info = ydl.extract_info(url, download=download)
    return info


def find_transcript(info: dict) -> str:
    """Look for a downloaded .vtt next to the media file, else try whisper."""
    video_id = info.get("id", "")
    for vtt in MEDIA_DIR.glob(f"*{video_id}*.vtt"):
        text = clean_vtt(vtt.read_text(encoding="utf-8", errors="replace"))
        if text:
            return text

    media_files = [
        p for p in MEDIA_DIR.glob(f"*{video_id}*")
        if p.suffix in (".mp4", ".webm", ".mkv", ".m4a", ".mp3")
    ]
    if media_files:
        try:
            from faster_whisper import WhisperModel
        except ImportError:
            return ""
        model = WhisperModel("small", compute_type="int8")
        segments, _ = model.transcribe(str(media_files[0]))
        return "\n".join(seg.text.strip() for seg in segments)
    return ""


def format_number(value) -> str:
    return f"{value:,}".replace(",", ".") if isinstance(value, int) else "unbekannt"


def write_note(info: dict, transcript: str, url: str, platform: str) -> Path:
    creator = info.get("uploader") or info.get("channel") or "unbekannt"
    title = info.get("title") or "ohne Titel"
    upload_date = info.get("upload_date", "")
    if upload_date and len(upload_date) == 8:
        upload_date = f"{upload_date[:4]}-{upload_date[4:6]}-{upload_date[6:]}"
    duration = info.get("duration")
    duration_str = f"{duration} s" if duration else "unbekannt"

    today = date.today().isoformat()
    filename = f"{today}_{platform}_{slugify(creator)}_{slugify(title, 40)}.md"
    target_dir = vault_path() / VORBILDER_SUBFOLDER
    target_dir.mkdir(parents=True, exist_ok=True)
    note_path = target_dir / filename

    transcript_block = transcript if transcript else (
        "Kein Transkript verfügbar (keine Captions, faster-whisper nicht installiert).\n"
        "Optional: `pip3 install faster-whisper` und Ingest wiederholen."
    )

    note = f"""---
quelle: {url}
plattform: {platform}
creator: "{creator}"
titel: "{title}"
veroeffentlicht: {upload_date or "unbekannt"}
dauer: {duration_str}
views: {format_number(info.get("view_count"))}
likes: {format_number(info.get("like_count"))}
kommentare: {format_number(info.get("comment_count"))}
ingest: {today}
analysiert: nein
---

# {creator} — {title}

## Beschreibung (Original)
{info.get("description") or "—"}

## Transkript
{transcript_block}

## Analyse
> Wird von Claude direkt nach dem Ingest ausgefüllt (Skill: media-ingest).
> Solange `analysiert: nein` im Frontmatter steht, ist diese Note unvollständig.

### Hook (erste 3 Sekunden)
### Format (Slideshow / Talking Head / Voiceover / Text-Overlay)
### CTA (was soll der Zuschauer tun)
### Warum es funktioniert (Mechanik, nicht Meinung)
### Übertragbar auf MAJER?
"""
    note_path.write_text(note, encoding="utf-8")
    return note_path


def main() -> None:
    parser = argparse.ArgumentParser(description="Social-Media-Video laden + analysieren")
    parser.add_argument("url", help="TikTok-, Instagram- oder YouTube-URL")
    parser.add_argument("--no-download", action="store_true", help="nur Metadaten + Captions")
    parser.add_argument("--cookies-browser", default=None, help="z.B. chrome (für Instagram)")
    args = parser.parse_args()

    platform = detect_platform(args.url)
    print(f"Plattform: {platform}")
    print("Lade Metadaten" + ("" if args.no_download else " + Video") + " ...")

    try:
        info = fetch(args.url, download=not args.no_download, cookies_browser=args.cookies_browser)
    except yt_dlp.utils.DownloadError as exc:
        print(f"FEHLER beim Laden: {exc}")
        if platform == "instagram":
            print("Hinweis: Instagram braucht meist Login — versuche --cookies-browser chrome")
        sys.exit(1)

    transcript = find_transcript(info)
    note_path = write_note(info, transcript, args.url, platform)

    media_files = sorted(MEDIA_DIR.glob(f"*{info.get('id', '')}*"))
    print(f"Media-Dateien: {len(media_files)} in {MEDIA_DIR}")
    for p in media_files:
        print(f"  {p.name}")
    print(f"Transkript: {'ja (' + str(len(transcript)) + ' Zeichen)' if transcript else 'NEIN'}")
    print(f"Note: {note_path}")
    print("NÄCHSTER SCHRITT: Analyse-Abschnitt der Note ausfüllen (Skill media-ingest).")


if __name__ == "__main__":
    main()
