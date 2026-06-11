"""
startup.py — Double-clap trigger for macOS.
Listens for two loud, high-frequency transients within 1.5 seconds.
On trigger: opens configured apps and launches Jarvis server if not running.
"""
import json
import subprocess
import time
import threading
import logging
from pathlib import Path

import numpy as np
import sounddevice as sd

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("jarvis.startup")

CONFIG_PATH = Path(__file__).parent / "config.json"
CONFIG = json.loads(CONFIG_PATH.read_text()) if CONFIG_PATH.exists() else {}

SAMPLE_RATE = 44100
CHUNK_DURATION = 0.05  # 50ms chunks
THRESHOLD = 0.15        # RMS amplitude for clap detection
CLAP_MIN_GAP = 0.1      # seconds between two claps (debounce)
CLAP_MAX_GAP = 1.5      # seconds — window for double-clap


def _rms(data: np.ndarray) -> float:
    return float(np.sqrt(np.mean(data ** 2)))


def _open_app(app_config: dict) -> None:
    app_type = app_config.get("type", "app")
    try:
        if app_type == "app":
            path = app_config.get("path", "")
            subprocess.Popen(["open", path])
            logger.info("Opened app: %s", app_config.get("name"))
        elif app_type == "url":
            subprocess.Popen(["open", app_config.get("url", "")])
            logger.info("Opened URL: %s", app_config.get("url"))
        elif app_type == "spotify":
            url = app_config.get("spotify_url", "")
            if url:
                subprocess.Popen(["open", url])
    except Exception as e:
        logger.warning("Could not open %s: %s", app_config.get("name"), e)


def _launch_server() -> None:
    import httpx
    port = CONFIG.get("server_port", 8000)
    try:
        r = httpx.get(f"http://127.0.0.1:{port}/", timeout=1)
        if r.status_code == 200:
            logger.info("Jarvis server already running.")
            return
    except Exception:
        pass

    server_path = Path(__file__).parent / "server.py"
    subprocess.Popen(
        ["python3", str(server_path)],
        cwd=str(Path(__file__).parent)
    )
    logger.info("Jarvis server started.")
    time.sleep(2)


def _on_double_clap() -> None:
    logger.info("Double clap detected — launching Jarvis.")
    _launch_server()

    for app in CONFIG.get("apps_on_startup", []):
        _open_app(app)
        time.sleep(0.3)

    spotify_url = CONFIG.get("spotify_track_url", "")
    if spotify_url:
        subprocess.Popen(["open", spotify_url])

    port = CONFIG.get("server_port", 8000)
    subprocess.Popen(["open", f"http://127.0.0.1:{port}/ui"])


def listen() -> None:
    logger.info("Jarvis listening for double clap... (Ctrl+C to stop)")
    clap_times: list[float] = []
    last_clap = 0.0

    def callback(indata, frames, time_info, status):
        nonlocal last_clap
        rms = _rms(indata[:, 0])
        now = time.time()

        if rms > THRESHOLD and (now - last_clap) > CLAP_MIN_GAP:
            last_clap = now
            clap_times.append(now)

            # Trim old entries outside the window
            while clap_times and (now - clap_times[0]) > CLAP_MAX_GAP:
                clap_times.pop(0)

            if len(clap_times) >= 2:
                clap_times.clear()
                threading.Thread(target=_on_double_clap, daemon=True).start()

    with sd.InputStream(
        samplerate=SAMPLE_RATE,
        channels=1,
        dtype="float32",
        blocksize=int(SAMPLE_RATE * CHUNK_DURATION),
        callback=callback
    ):
        while True:
            time.sleep(0.1)


if __name__ == "__main__":
    listen()
