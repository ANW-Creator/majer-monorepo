import base64
import io
import subprocess
import anthropic
import os


def read_screen(question: str = "What do you see on the screen?") -> str:
    # macOS screenshot via screencapture
    try:
        result = subprocess.run(
            ["screencapture", "-x", "-t", "png", "/tmp/jarvis_screen.png"],
            capture_output=True, timeout=5
        )
        if result.returncode != 0:
            return "Could not capture screen."
    except Exception as e:
        return f"Screen capture failed: {e}"

    with open("/tmp/jarvis_screen.png", "rb") as f:
        img_b64 = base64.standard_b64encode(f.read()).decode()

    client = anthropic.Anthropic()
    response = client.messages.create(
        model="claude-haiku-4-5-20251001",
        max_tokens=512,
        messages=[{
            "role": "user",
            "content": [
                {
                    "type": "image",
                    "source": {"type": "base64", "media_type": "image/png", "data": img_b64}
                },
                {"type": "text", "text": question}
            ]
        }]
    )
    return response.content[0].text
