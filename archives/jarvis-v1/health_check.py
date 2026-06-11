"""
Health check: runs at startup, hourly via scheduler, and on POST /health.
Writes append-only to logs/health.jsonl.
Returns a dict with pass/warn/fail per check and an overall status.
"""
import json
import os
import httpx
import anthropic
from datetime import datetime, timezone
from pathlib import Path


LOG_FILE = Path(__file__).parent / "logs" / "health.jsonl"


def _log(result: dict) -> None:
    LOG_FILE.parent.mkdir(exist_ok=True)
    with open(LOG_FILE, "a") as f:
        f.write(json.dumps(result) + "\n")


def _check_vps_infrastructure(base: str, token: str) -> dict:
    checks = {}
    headers = {"x-api-token": token} if token else {}

    # Ping
    try:
        r = httpx.get(f"{base}/", timeout=5)
        checks["vps_ping"] = "pass" if r.status_code == 200 else f"fail:{r.status_code}"
    except Exception as e:
        checks["vps_ping"] = f"fail:{e}"
        checks["vps_strategies"] = "skip"
        return checks

    # Auth + data
    try:
        r = httpx.get(f"{base}/strategies", headers=headers, timeout=10)
        if r.status_code == 401:
            checks["vps_strategies"] = "fail:invalid_token"
            return checks
        r.raise_for_status()
        data = r.json()
        checks["vps_strategies"] = "pass"
        checks["_strategy_data"] = data
    except Exception as e:
        checks["vps_strategies"] = f"fail:{e}"

    return checks


def _check_data_quality(channels: list) -> dict:
    checks = {}

    live = [ch for ch in channels if ch.get("has_data")]
    checks["channels_total"] = len(channels)
    checks["channels_live"] = len(live)

    if not live:
        checks["data_quality"] = "warn:no_live_channels"
        return checks

    errors = []
    for ch in live:
        if ch.get("buy_count", 0) == 0 and ch.get("sell_count", 0) == 0:
            errors.append(f"{ch['handle']}:zero_rules")

        for rule in ch.get("top_buy", []) + ch.get("top_sell", []):
            conf = rule.get("effective_confidence")
            if conf is not None and not (0.0 <= conf <= 1.0):
                errors.append(f"{ch['handle']}:invalid_confidence:{conf}")
            if not rule.get("rule") and not rule.get("note"):
                errors.append(f"{ch['handle']}:empty_rule_text")

    if errors:
        # zero_rules = agent is reachable and indexed, rules not yet extracted — infrastructure is healthy
        zero_only = all(":zero_rules" in e for e in errors)
        prefix = "warn" if zero_only else "fail"
        checks["data_quality"] = prefix + ":" + "|".join(errors)
    else:
        checks["data_quality"] = "pass"
    return checks


def _check_anthropic_api() -> str:
    try:
        client = anthropic.Anthropic()
        client.messages.create(
            model="claude-haiku-4-5-20251001",
            max_tokens=5,
            messages=[{"role": "user", "content": "ping"}]
        )
        return "pass"
    except Exception as e:
        return f"fail:{e}"


def _check_elevenlabs_api(api_key: str) -> str:
    if not api_key:
        return "warn:no_key_configured"
    try:
        r = httpx.get(
            "https://api.elevenlabs.io/v1/user",
            headers={"xi-api-key": api_key},
            timeout=5
        )
        if r.status_code == 200:
            data = r.json()
            remaining = data.get("subscription", {}).get("character_limit", 0) - data.get("subscription", {}).get("character_count", 0)
            if remaining < 1000:
                return f"warn:low_credits:{remaining}"
            return "pass"
        return f"fail:{r.status_code}"
    except Exception as e:
        return f"fail:{e}"


def _check_local_config() -> dict:
    checks = {}
    config_path = Path(__file__).parent / "config.json"
    if not config_path.exists():
        checks["config"] = "warn:config.json_not_found_run_SETUP.md"
        return checks

    try:
        config = json.loads(config_path.read_text())
        checks["config"] = "pass"

        vault = Path(config.get("obsidian_vault_path", ""))
        checks["obsidian_vault"] = "pass" if vault.exists() else f"warn:path_not_found:{vault}"
    except Exception as e:
        checks["config"] = f"fail:{e}"

    return checks


def run_health_check() -> dict:
    base = os.environ.get("YT_AGENT_URL", "http://187.127.70.15:8001")
    token = os.environ.get("YT_AGENT_TOKEN", "")
    elevenlabs_key = os.environ.get("ELEVENLABS_API_KEY", "")

    result = {
        "ts": datetime.now(timezone.utc).isoformat(),
        "checks": {}
    }

    # Infrastructure
    infra = _check_vps_infrastructure(base, token)
    strategy_data = infra.pop("_strategy_data", [])
    result["checks"].update(infra)

    # Data quality (only if infrastructure passed)
    if isinstance(strategy_data, list) and strategy_data:
        result["checks"].update(_check_data_quality(strategy_data))
    elif "vps_strategies" in infra and infra["vps_strategies"] == "pass":
        result["checks"]["data_quality"] = "warn:empty_response"

    # APIs
    result["checks"]["anthropic_api"] = _check_anthropic_api()
    result["checks"]["elevenlabs_api"] = _check_elevenlabs_api(elevenlabs_key)

    # Local
    result["checks"].update(_check_local_config())

    # Overall status
    statuses = list(result["checks"].values())
    if any(str(s).startswith("fail") for s in statuses):
        result["status"] = "fail"
    elif any(str(s).startswith("warn") for s in statuses):
        result["status"] = "warn"
    else:
        result["status"] = "pass"

    _log(result)
    return result


if __name__ == "__main__":
    from dotenv import load_dotenv
    load_dotenv()
    report = run_health_check()
    print(json.dumps(report, indent=2))
