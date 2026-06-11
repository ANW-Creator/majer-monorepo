"""
Heartbeat Monitor — checks system health every 60 seconds.
Writes status to PostgreSQL. n8n reads this before forwarding signals.
Alerts Telegram on any failure.
"""

import logging
import os
import socket
import time
from datetime import datetime

import MetaTrader5 as mt5
import requests
from sqlalchemy import text

from mt5_bridge import engine, send_telegram

log = logging.getLogger(__name__)
logging.basicConfig(level=logging.INFO, format="%(asctime)s [HEARTBEAT] %(levelname)s %(message)s")

CHECK_INTERVAL  = 60
WEBHOOK_PORT    = int(os.environ.get("WEBHOOK_PORT", "8000"))


def check_mt5_connected() -> bool:
    try:
        info = mt5.terminal_info()
        return info is not None and info.connected
    except Exception:
        return False


def check_mt5_logged_in() -> bool:
    try:
        account = mt5.account_info()
        return account is not None and account.login > 0
    except Exception:
        return False


def check_db_reachable() -> bool:
    try:
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
        return True
    except Exception:
        return False


def check_webhook_listening() -> bool:
    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(2)
        result = sock.connect_ex(("127.0.0.1", WEBHOOK_PORT))
        sock.close()
        return result == 0
    except Exception:
        return False


def write_health_to_db(checks: dict) -> None:
    failed = [k for k, v in checks.items() if not v]
    overall = "healthy" if not failed else ("degraded" if len(failed) < 3 else "down")
    try:
        with engine.connect() as conn:
            conn.execute(text("""
                INSERT INTO bridge_health
                    (mt5_connected, mt5_logged_in, db_reachable, webhook_listening,
                     overall_status, failed_checks)
                VALUES
                    (:mc, :ml, :db, :wh, :status, :failed)
            """), {
                "mc":     checks["mt5_connected"],
                "ml":     checks["mt5_logged_in"],
                "db":     checks["db_reachable"],
                "wh":     checks["webhook_listening"],
                "status": overall,
                "failed": failed or None,
            })
            conn.commit()
    except Exception as e:
        log.error("DB health write failed: %s", e)


_last_alert_at: dict[str, float] = {}


def run() -> None:
    log.info("Heartbeat daemon started (interval: %ds)", CHECK_INTERVAL)
    while True:
        try:
            checks = {
                "mt5_connected":    check_mt5_connected(),
                "mt5_logged_in":    check_mt5_logged_in(),
                "db_reachable":     check_db_reachable(),
                "webhook_listening": check_webhook_listening(),
            }
            failed = [k for k, v in checks.items() if not v]
            write_health_to_db(checks)

            if failed:
                now = time.time()
                last = _last_alert_at.get("heartbeat_fail", 0)
                if now - last > 600:  # alert at most every 10 minutes
                    send_telegram(
                        f"HEARTBEAT FAIL: {', '.join(failed)}\n"
                        f"Time: {datetime.now().isoformat()}",
                        "ERROR"
                    )
                    _last_alert_at["heartbeat_fail"] = now
                log.warning("Health checks failed: %s", failed)
            else:
                log.debug("All health checks OK")

        except Exception as e:
            log.error("Heartbeat loop error: %s", e)

        time.sleep(CHECK_INTERVAL)


if __name__ == "__main__":
    run()
