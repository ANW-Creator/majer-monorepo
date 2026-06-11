import httpx
import os


def get_trading_strategies(handle: str = "") -> str:
    base = os.environ.get("YT_AGENT_URL", "http://187.127.70.15:8001")
    token = os.environ.get("YT_AGENT_TOKEN", "")
    headers = {"x-api-token": token} if token else {}

    url = f"{base}/strategies/{handle}" if handle else f"{base}/strategies"
    try:
        resp = httpx.get(url, headers=headers, timeout=10)
        resp.raise_for_status()
        data = resp.json()
    except Exception as e:
        return f"Strategy agent not reachable: {e}"

    if isinstance(data, list):
        lines = []
        for ch in data:
            status = "live" if ch.get("has_data") else "pending"
            lines.append(
                f"{ch['title']} (@{ch['handle']}) — {status} | "
                f"buy:{ch['buy_count']} sell:{ch['sell_count']} risk:{ch['risk_count']}"
            )
            if ch.get("top_buy"):
                top = ch["top_buy"][0]
                rule_text = top.get("rule") or top.get("note", "")
                conf = round(top.get("effective_confidence", 0) * 100)
                lines.append(f"  Top Buy: {rule_text} ({conf}%)")
        return "\n".join(lines) if lines else "No channels available yet."

    # Single channel detail
    rules = data.get("rules", {})
    lines = [f"Channel: @{data.get('handle')}"]
    for category, items in rules.items():
        if items:
            lines.append(f"\n{category.upper().replace('_', ' ')}:")
            for r in items[:5]:
                text = r.get("rule") or r.get("note", "")
                conf = round(r.get("effective_confidence", 0) * 100)
                lines.append(f"  • {text} ({conf}%)")
    return "\n".join(lines)
