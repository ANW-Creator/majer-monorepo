"""
FastAPI webhook receiver — entry point for TradingView alerts.
Validates the HMAC token, queues signals serially (concurrency protection),
and dispatches to mt5_bridge.execute_signal().
"""

import asyncio
import hashlib
import hmac
import json
import logging
import os
from datetime import datetime, timezone
from zoneinfo import ZoneInfo

import uvicorn
from fastapi import FastAPI, HTTPException, Request
from pydantic import BaseModel
from sqlalchemy import text

from mt5_bridge import execute_signal, engine, send_telegram

log = logging.getLogger(__name__)
logging.basicConfig(level=logging.INFO, format="%(asctime)s [WEBHOOK] %(levelname)s %(message)s")

WEBHOOK_SECRET = os.environ["WEBHOOK_SECRET"]
BERLIN = ZoneInfo("Europe/Berlin")

app = FastAPI(title="Nova-EA Webhook Receiver")

# Serial queue — prevents "Trade Context is Busy" on concurrent signals
signal_queue: asyncio.Queue = asyncio.Queue()


# ─── Auth ─────────────────────────────────────────────────────────────────────

def validate_token(payload: dict) -> bool:
    """HMAC-SHA256 token: sha256(SECRET_KEY + timestamp_string).
    Also validates timestamp freshness to prevent replay attacks.
    """
    received = payload.get("auth_token", "")
    ts       = payload.get("timestamp", "")
    if not received or not ts:
        return False
    try:
        signal_time = datetime.fromisoformat(ts.replace("Z", "+00:00"))
        age_seconds = (datetime.now(timezone.utc) - signal_time).total_seconds()
        if abs(age_seconds) > 300:  # 5-minute window covers NTP drift
            log.warning("Rejected signal: timestamp too old/far (age=%.0fs)", age_seconds)
            return False
    except (ValueError, TypeError):
        return False
    expected = hmac.new(WEBHOOK_SECRET.encode(), ts.encode(), hashlib.sha256).hexdigest()
    return hmac.compare_digest(received, expected)


# ─── Signal Worker ────────────────────────────────────────────────────────────

MAX_SIGNAL_AGE_SECONDS = 30


async def signal_worker() -> None:
    """Consumes signals one at a time with 500ms gap to avoid MT5 concurrency issues."""
    while True:
        signal = await signal_queue.get()
        try:
            ts = signal.get("timestamp", "")
            try:
                signal_time = datetime.fromisoformat(ts.replace("Z", "+00:00"))
                age = (datetime.now(timezone.utc) - signal_time).total_seconds()
                if age > MAX_SIGNAL_AGE_SECONDS:
                    log.warning("Signal discarded: %.0fs old (max %ds) — %s %s",
                                age, MAX_SIGNAL_AGE_SECONDS,
                                signal.get("asset"), signal.get("direction"))
                    _log_signal_disposition(signal, {"status": "rejected", "reason": f"stale:{age:.0f}s"})
                    continue
            except (ValueError, TypeError):
                pass  # missing/invalid timestamp: let execute_signal handle it

            result = await asyncio.get_event_loop().run_in_executor(None, execute_signal, signal)
            _log_signal_disposition(signal, result)
        except Exception as e:
            log.error("Signal worker error: %s", e)
        finally:
            signal_queue.task_done()
            await asyncio.sleep(0.5)  # 500ms buffer between MT5 calls


def _log_signal_disposition(signal: dict, result: dict) -> None:
    try:
        with engine.connect() as conn:
            conn.execute(text("""
                INSERT INTO signals (
                    asset, direction, entry_price, sl_price, tp1_price, tp2_price,
                    sweep_level, setup_quality, killzone, entry_tf, cot_bias,
                    raw_payload, disposition, rejection_reason, trade_id
                ) VALUES (
                    :asset, :direction, :entry, :sl, :tp1, :tp2,
                    :sweep, :quality, :kz, :tf, :cot,
                    :payload::jsonb, :disp, :reason, :tid
                )
            """), {
                "asset":     signal.get("asset"),
                "direction": signal.get("direction"),
                "entry":     signal.get("entry_price"),
                "sl":        signal.get("sl_price"),
                "tp1":       signal.get("tp1_price"),
                "tp2":       signal.get("tp2_price"),
                "sweep":     signal.get("sweep_level"),
                "quality":   signal.get("setup_quality", "A"),
                "kz":        signal.get("killzone"),
                "tf":        signal.get("entry_tf"),
                "cot":       signal.get("cot_bias", 1.0),
                "payload":   json.dumps(signal),
                "disp":      result.get("status", "error"),
                "reason":    result.get("reason"),
                "tid":       result.get("trade_id"),
            })
            conn.commit()
    except Exception as e:
        log.error("Log signal failed: %s", e)


# ─── Endpoints ────────────────────────────────────────────────────────────────

@app.on_event("startup")
async def startup() -> None:
    asyncio.create_task(signal_worker())
    log.info("Signal worker started")


@app.post("/signal")
async def receive_signal(request: Request) -> dict:
    try:
        payload = await request.json()
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid JSON")

    if not validate_token(payload):
        log.warning("Rejected signal: invalid auth token from %s", request.client.host)
        raise HTTPException(status_code=403, detail="Invalid token")

    # Enrich with bridge-health check
    if os.path.exists("/tmp/trading_halt.flag"):
        log.info("Signal received but system halted: %s %s",
                 payload.get("asset"), payload.get("direction"))
        return {"status": "queued", "note": "system_halted"}

    await signal_queue.put(payload)
    log.info("Signal queued: %s %s (queue size: %d)",
             payload.get("asset"), payload.get("direction"), signal_queue.qsize())
    return {"status": "queued", "queue_depth": signal_queue.qsize()}


@app.get("/health")
async def health() -> dict:
    return {
        "status":     "ok",
        "halted":     os.path.exists("/tmp/trading_halt.flag"),
        "rollover":   os.path.exists("/tmp/rollover_active.flag"),
        "queue_size": signal_queue.qsize(),
        "time_cet":   datetime.now(BERLIN).isoformat(),
    }


@app.post("/manual/halt")
async def manual_halt(request: Request) -> dict:
    body = await request.json()
    reason = body.get("reason", "manual")
    with open("/tmp/trading_halt.flag", "w") as f:
        f.write(f"{reason}|manual_never_auto_resume")
    send_telegram(f"Manual HALT activated: {reason}", "CRITICAL")
    return {"status": "halted", "reason": reason}


@app.post("/manual/resume")
async def manual_resume() -> dict:
    try:
        os.remove("/tmp/trading_halt.flag")
        send_telegram("Manual HALT lifted. Trading resumed.", "WARN")
        return {"status": "resumed"}
    except FileNotFoundError:
        return {"status": "not_halted"}


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000, log_level="info")
