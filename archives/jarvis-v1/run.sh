#!/bin/zsh
# Start Jarvis server using the project's virtual environment.
# Usage: ./run.sh
# Or from anywhere: bash /path/to/run.sh

SCRIPT_DIR="${0:A:h}"
VENV="$SCRIPT_DIR/.venv/bin/python"

if [[ ! -x "$VENV" ]]; then
  echo "venv not found at $VENV — run: python3 -m venv .venv && .venv/bin/pip install -r requirements.txt"
  exit 1
fi

cd "$SCRIPT_DIR"
exec "$VENV" server.py
