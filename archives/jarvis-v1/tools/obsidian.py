import json
from datetime import date
from pathlib import Path


def _load_config() -> dict:
    try:
        return json.loads(Path(__file__).parent.parent.joinpath("config.json").read_text())
    except Exception:
        return {}


def _vault_path() -> Path:
    config = _load_config()
    return Path(config.get("obsidian_vault_path", ""))


def read_obsidian(subfolder: str = "") -> str:
    config = _load_config()
    if not config:
        return "config.json not found. Run SETUP.md first."

    vault = _vault_path()
    inbox = config.get("obsidian_inbox_path", "Inbox")
    target = vault / (subfolder if subfolder else inbox)

    if not target.exists():
        return f"Path not found: {target}"

    notes = []
    if target.is_file():
        notes.append(f"# {target.name}\n{target.read_text()[:2000]}")
    else:
        for md in sorted(target.glob("*.md"))[:10]:
            content = md.read_text()[:500]
            notes.append(f"# {md.stem}\n{content}")

    return "\n\n---\n\n".join(notes) if notes else "No notes found."


def write_note(subfolder: str, title: str, content: str) -> str:
    """Create or overwrite a note. Returns a confirmation string."""
    vault = _vault_path()
    if not vault or not vault.parent.exists():
        return f"Vault not found: {vault}"

    target_dir = vault / subfolder
    target_dir.mkdir(parents=True, exist_ok=True)

    # Sanitize filename: slashes and backslashes are not allowed in filenames
    safe_title = title.replace("/", "-").replace("\\", "-").strip()
    path = target_dir / f"{safe_title}.md"
    path.write_text(f"# {title}\n\n{content}")
    return f"Note saved: {path}"


def create_task(title: str, due_date: str = "") -> str:
    """Append a checkbox task to Tasks/open.md."""
    vault = _vault_path()
    if not vault or not vault.parent.exists():
        return f"Vault not found: {vault}"

    task_file = vault / "Tasks" / "open.md"
    task_file.parent.mkdir(parents=True, exist_ok=True)

    if not task_file.exists():
        task_file.write_text("# Open Tasks\n\n")

    line = f"- [ ] {title}"
    if due_date:
        line += f" 📅 {due_date}"
    line += f"  — added {date.today().isoformat()}\n"

    with open(task_file, "a") as f:
        f.write(line)

    return f"Task added: {title}"


def read_daily_note() -> str:
    """Read today's daily note, creating it if it does not exist yet."""
    vault = _vault_path()
    if not vault or not vault.parent.exists():
        return f"Vault not found: {vault}"

    today = date.today().isoformat()
    daily_dir = vault / "Daily"
    daily_dir.mkdir(parents=True, exist_ok=True)

    path = daily_dir / f"{today}.md"
    if not path.exists():
        path.write_text(f"# {today}\n\n")
        return f"Daily note created for {today}."

    return path.read_text()[:3000]
