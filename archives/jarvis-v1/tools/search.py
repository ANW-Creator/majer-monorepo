import httpx
import re


def search_web(query: str) -> str:
    headers = {"User-Agent": "Mozilla/5.0 (compatible; Jarvis/1.0)"}
    try:
        resp = httpx.get(
            "https://html.duckduckgo.com/html/",
            params={"q": query},
            headers=headers,
            timeout=10,
            follow_redirects=True,
        )
        resp.raise_for_status()
    except Exception as e:
        return f"Search failed: {e}"

    # Extract result snippets from DDG HTML
    snippets = re.findall(r'class="result__snippet"[^>]*>(.*?)</a>', resp.text, re.DOTALL)
    titles = re.findall(r'class="result__title"[^>]*>.*?<a[^>]*>(.*?)</a>', resp.text, re.DOTALL)

    def clean(s: str) -> str:
        return re.sub(r'<[^>]+>', '', s).strip()

    results = []
    for i, (t, s) in enumerate(zip(titles[:5], snippets[:5])):
        results.append(f"{i+1}. {clean(t)}: {clean(s)}")

    return "\n".join(results) if results else "No results found."
