"""
Background scheduler — APScheduler BackgroundScheduler.

Jobs registered at startup:
  health_loop      : IntervalTrigger every `interval_seconds` (default 3600)
  morning_briefing : CronTrigger at config "morning_briefing_time" (default "07:30")
                     only added when the config key is present and non-empty

Dependency injection: server.py calls inject_push(fn) after defining its broadcast
function. The scheduler never imports server.py — dependency is one-directional.
"""
import logging
from typing import Callable

from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.triggers.cron import CronTrigger
from apscheduler.triggers.interval import IntervalTrigger

from health_check import run_health_check

logger = logging.getLogger("jarvis.scheduler")

_scheduler: BackgroundScheduler | None = None
_push_fn: Callable[[str], None] | None = None


def inject_push(fn: Callable[[str], None]) -> None:
    """Called by server.py to give the scheduler access to the broadcast channel."""
    global _push_fn
    _push_fn = fn


def _health_job() -> None:
    try:
        result = run_health_check()
        if result["status"] == "fail":
            logger.error("Health check FAILED: %s", result["checks"])
        elif result["status"] == "warn":
            logger.warning("Health check WARNING: %s", result["checks"])
        else:
            logger.info("Health check passed.")
    except Exception as e:
        logger.error("Health check exception: %s", e)


def _briefing_job() -> None:
    if _push_fn:
        _push_fn("Guten Morgen Sir. Hier Ihr Tagesbriefing.")
    else:
        logger.warning("Morning briefing triggered but no push function injected.")


def start(
    interval_seconds: int = 3600,
    morning_briefing_time: str = "07:30",
) -> "BackgroundScheduler":
    global _scheduler

    _scheduler = BackgroundScheduler(timezone="Europe/Berlin")

    _scheduler.add_job(
        _health_job,
        IntervalTrigger(seconds=interval_seconds),
        id="health_loop",
        max_instances=1,
        replace_existing=True,
    )

    if morning_briefing_time:
        try:
            hour_str, minute_str = morning_briefing_time.split(":")
            _scheduler.add_job(
                _briefing_job,
                CronTrigger(
                    hour=int(hour_str),
                    minute=int(minute_str),
                    timezone="Europe/Berlin",
                ),
                id="morning_briefing",
                max_instances=1,
                replace_existing=True,
            )
            logger.info("Morning briefing scheduled at %s Europe/Berlin", morning_briefing_time)
        except ValueError:
            logger.warning("Invalid morning_briefing_time '%s' — briefing job skipped", morning_briefing_time)

    _scheduler.start()
    job_ids = [j.id for j in _scheduler.get_jobs()]
    logger.info("Scheduler started. Jobs: %s", job_ids)
    return _scheduler


def get_jobs_info() -> list[dict]:
    """Returns serialisable job metadata for /api/state."""
    if not _scheduler:
        return []
    jobs = []
    for job in _scheduler.get_jobs():
        next_run = job.next_run_time.isoformat() if job.next_run_time else None
        jobs.append({
            "id": job.id,
            "trigger": str(job.trigger),
            "next_run": next_run,
        })
    return jobs
