import base64
import os
from pathlib import Path


def analyze_file(path: str, question: str = "") -> str:
    """
    Extract and return content from a file for Claude to analyze.
    Supports: PDF, images (PNG/JPG/GIF/WEBP), plain text, markdown, code.
    Returns extracted text content or a description prompt for vision models.
    """
    p = Path(path)
    if not p.exists():
        return f"File not found: {path}"

    suffix = p.suffix.lower()
    question_hint = f"\n\nUser question: {question}" if question else ""

    # ── PDF ────────────────────────────────────────────────────────────────────
    if suffix == ".pdf":
        try:
            from pypdf import PdfReader
            reader = PdfReader(str(p))
            pages = []
            for i, page in enumerate(reader.pages[:20]):  # cap at 20 pages
                text = page.extract_text() or ""
                if text.strip():
                    pages.append(f"[Page {i+1}]\n{text.strip()}")
            if not pages:
                return f"PDF contains no extractable text (may be scanned image). File: {p.name}"
            content = "\n\n".join(pages)[:15000]
            return f"PDF: {p.name} ({len(reader.pages)} pages)\n\n{content}{question_hint}"
        except Exception as e:
            return f"PDF read error: {e}"

    # ── Images — via Claude Vision ─────────────────────────────────────────────
    if suffix in {".png", ".jpg", ".jpeg", ".gif", ".webp"}:
        try:
            import anthropic
            with open(p, "rb") as f:
                data = base64.standard_b64encode(f.read()).decode()
            media_types = {
                ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
                ".gif": "image/gif", ".webp": "image/webp",
            }
            media_type = media_types.get(suffix, "image/png")
            client = anthropic.Anthropic()
            prompt = question if question else "Describe what you see in this image in detail."
            msg = client.messages.create(
                model="claude-haiku-4-5-20251001",
                max_tokens=1024,
                messages=[{
                    "role": "user",
                    "content": [
                        {"type": "image", "source": {"type": "base64", "media_type": media_type, "data": data}},
                        {"type": "text", "text": prompt},
                    ],
                }],
            )
            return f"Image analysis ({p.name}): {msg.content[0].text}"
        except Exception as e:
            return f"Image analysis error: {e}"

    # ── Text / Code / Markdown ─────────────────────────────────────────────────
    text_suffixes = {
        ".txt", ".md", ".py", ".ts", ".tsx", ".js", ".jsx",
        ".json", ".yaml", ".yml", ".toml", ".csv", ".html",
        ".css", ".sh", ".env", ".log",
    }
    if suffix in text_suffixes or suffix == "":
        try:
            content = p.read_text(errors="replace")[:12000]
            return f"File: {p.name}\n\n{content}{question_hint}"
        except Exception as e:
            return f"Text read error: {e}"

    return f"Unsupported file type: {suffix}. Supported: PDF, PNG/JPG/GIF/WEBP, TXT, MD, PY, TS, JSON, YAML, CSV."
