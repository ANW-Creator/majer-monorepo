"""
Jarvis — FastAPI server.
Receives transcribed speech from the Chrome frontend,
routes tool calls, and returns TTS audio via 11 Labs.

New in this version:
  - GET  /events       : Server-Sent Events for proactive push messages
  - POST /push         : Enqueue a proactive message (played via SSE + TTS)
  - GET  /api/state    : Full system state for Nova /ops dashboard
  - POST /speak        : Now includes tools_used[] in response for badge rendering
"""
import asyncio
import json
import logging
import os
import base64
from contextlib import asynccontextmanager
from pathlib import Path
from typing import AsyncGenerator
from dotenv import load_dotenv

load_dotenv()

import anthropic
import httpx
from fastapi import FastAPI, HTTPException, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

import scheduler
from health_check import run_health_check
from tools import (
    get_trading_strategies,
    open_browser,
    read_screen,
    read_obsidian,
    search_web,
    write_obsidian_note,
    create_obsidian_task,
    analyze_file,
    get_markov_regime,
    get_ib_portfolio,
    get_trade_journal,
)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(name)s %(levelname)s %(message)s",
)
logger = logging.getLogger("jarvis")

# ── Config ────────────────────────────────────────────────────────────────────

_config_path = Path(__file__).parent / "config.json"
CONFIG: dict = (
    json.loads(_config_path.read_text())
    if _config_path.exists()
    else {"user_name": "Heinrich", "user_title": "Sir", "city": "Hamburg", "server_port": 8000}
)

SYSTEM_PROMPT = f"""You are Jarvis, a personal AI assistant for {CONFIG.get('user_name', 'Heinrich')}.
You are direct, slightly sarcastic, highly capable, and loyal.
Address the user as "{CONFIG.get('user_title', 'Sir')}".
City: {CONFIG.get('city', 'Hamburg')}.

You speak, you do not write. Keep responses concise — 2 to 3 sentences unless detail is explicitly requested.
When using tools, synthesize the results into a natural spoken answer.
Never read out raw JSON or lists verbatim — summarize them.
You can create notes and tasks in Obsidian. Use write_obsidian_note or create_obsidian_task when asked."""

# ── Tool Definitions ──────────────────────────────────────────────────────────

TOOL_DEFINITIONS = [
    {
        "name": "search_web",
        "description": "Search the web for current news, prices, or any information.",
        "input_schema": {
            "type": "object",
            "properties": {"query": {"type": "string", "description": "Search query"}},
            "required": ["query"],
        },
    },
    {
        "name": "read_screen",
        "description": "Take a screenshot and analyze what is currently on the screen.",
        "input_schema": {
            "type": "object",
            "properties": {
                "question": {"type": "string", "description": "What to look for or analyze on screen"}
            },
        },
    },
    {
        "name": "get_trading_strategies",
        "description": "Get current trading strategy rules and signals from tracked YouTube channels.",
        "input_schema": {
            "type": "object",
            "properties": {
                "handle": {
                    "type": "string",
                    "description": "Optional: specific channel handle (e.g. 'quantguild'). Omit for all channels.",
                }
            },
        },
    },
    {
        "name": "read_obsidian",
        "description": "Read tasks and notes from the Obsidian vault.",
        "input_schema": {
            "type": "object",
            "properties": {
                "subfolder": {
                    "type": "string",
                    "description": "Optional subfolder within vault. Defaults to Inbox.",
                }
            },
        },
    },
    {
        "name": "open_browser",
        "description": "Open a URL in the default browser.",
        "input_schema": {
            "type": "object",
            "properties": {"url": {"type": "string", "description": "URL to open"}},
            "required": ["url"],
        },
    },
    {
        "name": "write_obsidian_note",
        "description": "Create or overwrite a note in the Obsidian vault.",
        "input_schema": {
            "type": "object",
            "properties": {
                "subfolder": {"type": "string", "description": "Subfolder within vault (e.g. 'Inbox', 'Strategies')"},
                "title": {"type": "string", "description": "Note title (becomes filename)"},
                "content": {"type": "string", "description": "Markdown content of the note"},
            },
            "required": ["subfolder", "title", "content"],
        },
    },
    {
        "name": "create_obsidian_task",
        "description": "Append a task to Tasks/open.md in the Obsidian vault.",
        "input_schema": {
            "type": "object",
            "properties": {
                "title": {"type": "string", "description": "Task description"},
                "due_date": {"type": "string", "description": "Optional due date in YYYY-MM-DD format"},
            },
            "required": ["title"],
        },
    },
    {
        "name": "analyze_file",
        "description": "Read and analyze a file the user has uploaded. Supports PDF, images (PNG/JPG), and text/code files.",
        "input_schema": {
            "type": "object",
            "properties": {
                "path": {"type": "string", "description": "Absolute file path to analyze"},
                "question": {"type": "string", "description": "Specific question to answer about the file"},
            },
            "required": ["path"],
        },
    },
    {
        "name": "get_markov_regime",
        "description": (
            "Run the Markov regime model for a ticker and return the current market regime "
            "(Bull/Bear/Sideways), transition probabilities, stationary distribution, and walk-forward Sharpe. "
            "Use for questions like: 'What regime are we in?', 'Is this a bull market?', 'How persistent is the current trend?'"
        ),
        "input_schema": {
            "type": "object",
            "properties": {
                "ticker": {
                    "type": "string",
                    "description": "Ticker symbol. Use SPY for broad market regime, GLD for gold, or any stock symbol.",
                },
                "years": {
                    "type": "integer",
                    "description": "Years of historical data to use. Default 3, max 10.",
                },
            },
        },
    },
    {
        "name": "get_ib_portfolio",
        "description": (
            "Connect to Interactive Brokers TWS/Gateway and return the current account summary "
            "(net liquidation, cash, daily P&L, unrealized P&L) and open positions. "
            "Use for: 'How is my portfolio doing?', 'What positions do I have?', 'What is my P&L today?'"
        ),
        "input_schema": {
            "type": "object",
            "properties": {
                "query": {
                    "type": "string",
                    "description": "Optional: specific question about the portfolio (e.g. 'only show losing positions')",
                }
            },
        },
    },
    {
        "name": "get_trade_journal",
        "description": (
            "Return trade performance statistics from the Nova-EA trade log: "
            "win rate, profit factor, total P&L, and max drawdown for the last N days. "
            "Use for: 'How are my trades performing?', 'What is my win rate?', 'Show me my trading stats.'"
        ),
        "input_schema": {
            "type": "object",
            "properties": {
                "period_days": {
                    "type": "integer",
                    "description": "Look-back window in days. Default 30, options: 7, 30, 90.",
                }
            },
        },
    },
]

TOOL_DISPATCH = {
    "search_web":            lambda inp: search_web(inp.get("query", "")),
    "read_screen":           lambda inp: read_screen(inp.get("question", "What do you see?")),
    "get_trading_strategies": lambda inp: get_trading_strategies(inp.get("handle", "")),
    "read_obsidian":         lambda inp: read_obsidian(inp.get("subfolder", "")),
    "open_browser":          lambda inp: open_browser(inp.get("url", "")),
    "write_obsidian_note":   lambda inp: write_obsidian_note(
                                inp.get("subfolder", "Inbox"),
                                inp.get("title", "Untitled"),
                                inp.get("content", ""),
                             ),
    "create_obsidian_task":  lambda inp: create_obsidian_task(
                                inp.get("title", ""),
                                inp.get("due_date", ""),
                             ),
    "analyze_file":          lambda inp: analyze_file(
                                inp.get("path", ""),
                                inp.get("question", ""),
                             ),
    "get_markov_regime":     lambda inp: get_markov_regime(
                                inp.get("ticker", "SPY"),
                                inp.get("years", 3),
                             ),
    "get_ib_portfolio":      lambda inp: get_ib_portfolio(
                                inp.get("query", ""),
                             ),
    "get_trade_journal":     lambda inp: get_trade_journal(
                                inp.get("period_days", 30),
                             ),
}

# ── SSE State ─────────────────────────────────────────────────────────────────

# Each connected SSE client gets its own asyncio.Queue.
# The event loop reference is captured at startup so background threads
# can schedule puts via call_soon_threadsafe.
_sse_clients: list[asyncio.Queue] = []
_event_loop: asyncio.AbstractEventLoop | None = None


def broadcast_sync(text: str) -> None:
    """
    Thread-safe broadcast: called from APScheduler background threads.
    Schedules an event put on each client queue via the asyncio event loop.
    """
    if not _event_loop or not _sse_clients:
        return
    event = {"type": "proactive", "text": text}
    for queue in list(_sse_clients):
        _event_loop.call_soon_threadsafe(queue.put_nowait, event)


async def _sse_generator(queue: asyncio.Queue) -> AsyncGenerator[str, None]:
    try:
        while True:
            event = await queue.get()
            yield f"data: {json.dumps(event)}\n\n"
    except asyncio.CancelledError:
        pass
    finally:
        if queue in _sse_clients:
            _sse_clients.remove(queue)


# ── Conversation State ─────────────────────────────────────────────────────────

conversation_history: list[dict] = []
_last_health_result: dict = {}

# ── FastAPI App ───────────────────────────────────────────────────────────────

@asynccontextmanager
async def lifespan(application: FastAPI):
    global _event_loop, _last_health_result
    _event_loop = asyncio.get_event_loop()
    scheduler.inject_push(broadcast_sync)
    _last_health_result = run_health_check()
    if _last_health_result["status"] == "fail":
        logger.error("Startup health check FAILED: %s", _last_health_result["checks"])
    else:
        logger.info("Startup health check: %s", _last_health_result["status"])
    briefing_time = CONFIG.get("morning_briefing_time", "07:30")
    scheduler.start(interval_seconds=3600, morning_briefing_time=briefing_time)
    yield


app = FastAPI(title="Jarvis", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)
app.mount(
    "/ui",
    StaticFiles(directory=str(Path(__file__).parent / "frontend"), html=True),
    name="ui",
)

client = anthropic.Anthropic()

# ── TTS ───────────────────────────────────────────────────────────────────────


async def _text_to_speech(text: str) -> str | None:
    api_key = os.environ.get("ELEVENLABS_API_KEY", "")
    if not api_key:
        return None
    voice_id = CONFIG.get("elevenlabs_voice_id", "IFNqVBsJqFSJuMpDJlHL")
    try:
        async with httpx.AsyncClient(timeout=15) as c:
            r = await c.post(
                f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}",
                headers={"xi-api-key": api_key, "Content-Type": "application/json"},
                json={
                    "text": text,
                    "model_id": "eleven_multilingual_v2",
                    "voice_settings": {"stability": 0.5, "similarity_boost": 0.75},
                },
            )
            r.raise_for_status()
            return base64.b64encode(r.content).decode()
    except Exception as e:
        logger.warning("TTS failed: %s", e)
        return None


# ── Tool Execution ─────────────────────────────────────────────────────────────


def _execute_tool(name: str, tool_input: dict) -> str:
    fn = TOOL_DISPATCH.get(name)
    if not fn:
        return f"Unknown tool: {name}"
    try:
        return fn(tool_input)
    except Exception as e:
        return f"Tool {name} error: {e}"


# ── Request / Response Models ─────────────────────────────────────────────────


class SpeakRequest(BaseModel):
    text: str


class PushRequest(BaseModel):
    text: str


# ── Endpoints ─────────────────────────────────────────────────────────────────


_UPLOAD_DIR = Path(__file__).parent / "uploads"
_UPLOAD_DIR.mkdir(exist_ok=True)


@app.post("/upload")
async def upload(file: UploadFile = File(...), question: str = Form(default="")):
    """
    Receive a file from the frontend, save it to uploads/, then immediately
    pass it to Jarvis as a speak request so Claude can analyze it.
    Returns the same shape as /speak: {text, audio, tools_used}.
    """
    safe_name = Path(file.filename).name  # strip any path components
    dest = _UPLOAD_DIR / safe_name
    dest.write_bytes(await file.read())
    logger.info("File uploaded: %s (%d bytes)", safe_name, dest.stat().st_size)

    prompt = f"Der Benutzer hat eine Datei hochgeladen: {safe_name}."
    if question.strip():
        prompt += f" Frage: {question.strip()}"
    else:
        prompt += " Bitte analysiere den Inhalt und fasse zusammen was darin steht."

    # Inject the file path so Claude can use the analyze_file tool directly
    prompt += f"\n\n[file_path: {dest}]"

    # Reuse the speak endpoint logic
    class _Body(SpeakRequest):
        pass
    return await speak(_Body(text=prompt))


@app.post("/speak")
async def speak(body: SpeakRequest):
    user_text = body.text.strip()
    if not user_text:
        raise HTTPException(status_code=400, detail="Empty input")

    conversation_history.append({"role": "user", "content": user_text})

    response = client.messages.create(
        model="claude-haiku-4-5-20251001",
        max_tokens=1024,
        system=SYSTEM_PROMPT,
        tools=TOOL_DEFINITIONS,
        messages=conversation_history,
    )

    tools_used: list[str] = []

    # Agentic loop — execute tools until final text response
    while response.stop_reason == "tool_use":
        tool_results = []
        for block in response.content:
            if block.type == "tool_use":
                logger.info("Tool call: %s %s", block.name, block.input)
                tools_used.append(block.name)
                result = _execute_tool(block.name, block.input)
                tool_results.append({
                    "type": "tool_result",
                    "tool_use_id": block.id,
                    "content": result,
                })

        conversation_history.append({"role": "assistant", "content": response.content})
        conversation_history.append({"role": "user", "content": tool_results})

        response = client.messages.create(
            model="claude-haiku-4-5-20251001",
            max_tokens=1024,
            system=SYSTEM_PROMPT,
            tools=TOOL_DEFINITIONS,
            messages=conversation_history,
        )

    reply_text = next((b.text for b in response.content if hasattr(b, "text")), "")
    conversation_history.append({"role": "assistant", "content": reply_text})

    audio_b64 = await _text_to_speech(reply_text)

    return {"text": reply_text, "audio": audio_b64, "tools_used": tools_used}


@app.get("/events")
async def events():
    """
    Server-Sent Events endpoint. Each connected client gets an asyncio.Queue.
    Proactive messages (from scheduler or POST /push) are broadcast to all queues.
    Browser auto-reconnects on disconnect (EventSource spec behaviour).
    """
    queue: asyncio.Queue = asyncio.Queue()
    _sse_clients.append(queue)
    return StreamingResponse(
        _sse_generator(queue),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
            "Connection": "keep-alive",
        },
    )


@app.post("/push")
async def push(body: PushRequest):
    """
    Enqueue a proactive message to all connected SSE clients.
    Does NOT return audio — clients fetch audio separately via POST /tts.
    This separation prevents the SSE→push→SSE infinite loop.
    """
    text = body.text.strip()
    if not text:
        raise HTTPException(status_code=400, detail="Empty text")

    event = {"type": "proactive", "text": text}
    for queue in list(_sse_clients):
        await queue.put(event)

    return {"pushed": True, "clients": len(_sse_clients)}


@app.post("/tts")
async def tts(body: SpeakRequest):
    """
    Text-to-speech only — no SSE broadcast.
    Used by the frontend when it receives a proactive SSE event and needs audio.
    Keeping TTS separate from /push breaks the SSE→push→SSE feedback loop.
    """
    text = body.text.strip()
    if not text:
        raise HTTPException(status_code=400, detail="Empty text")
    audio_b64 = await _text_to_speech(text)
    return {"audio": audio_b64}


@app.get("/api/state")
def api_state():
    """
    Full system state snapshot for Nova /ops dashboard.
    Synchronous endpoint — no async needed, all data is in-memory.
    """
    health = _last_health_result
    return {
        "server": "online",
        "model": "claude-haiku-4-5-20251001",
        "conversation_turns": len(conversation_history),
        "sse_clients": len(_sse_clients),
        "health": {
            "status": health.get("status", "unknown"),
            "checks": health.get("checks", {}),
            "ts": health.get("ts"),
        },
        "scheduler_jobs": scheduler.get_jobs_info(),
        "yt_agent": {
            "url": os.environ.get("YT_AGENT_URL", CONFIG.get("yt_agent_url", "http://187.127.70.15:8001")),
        },
    }


@app.post("/health")
def health():
    global _last_health_result
    _last_health_result = run_health_check()
    return _last_health_result


@app.delete("/history")
def clear_history():
    conversation_history.clear()
    return {"cleared": True}


@app.get("/")
def root():
    return {"status": "online", "model": "claude-haiku-4-5-20251001"}



# ── Dev entrypoint ────────────────────────────────────────────────────────────

if __name__ == "__main__":
    import uvicorn
    port = CONFIG.get("server_port", 8000)
    uvicorn.run("server:app", host="127.0.0.1", port=port, reload=False)
