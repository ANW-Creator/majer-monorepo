import subprocess


def open_browser(url: str) -> str:
    try:
        subprocess.Popen(["open", url])
        return f"Opened: {url}"
    except Exception as e:
        return f"Could not open browser: {e}"
