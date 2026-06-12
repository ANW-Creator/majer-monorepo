# Codex-Auftrag (in deinem Codex-Fenster ausführen)

Zwei unabhängige, rein mechanische Aufgaben. Kein Design, keine Logik-Entscheidung. Läuft lokal, kostet KEIN Fable-Limit. Repo-Root: `/Users/heinrich/dev/majer-monorepo`. Branch: `feat/agent-city` (`git checkout feat/agent-city` zuerst). Nach jedem Block committen: `git add -A && git commit -m "codex: <was>"`.

## Aufgabe A — Video-Transkription (V1–V5)
Metadaten + Beschreibungen liegen schon in `Verein Digitale Bildung und Medienkompetenzen/40-Vorbilder/ingest/<VIDEO_ID>/`. Es fehlen Audio + Transkript (YouTube blockt Untertitel via PO-Token, deshalb Audio→Whisper).

Video-IDs: `eBXx4UbqQ-I  WVT2FCjhDDY  c8TE0T_LLt4  4itY-VI7QSE  p28qPYMOSzw`

1. Tools installieren: `brew install ffmpeg` und `python3 -m pip install -U faster-whisper`.
2. Pro ID Audio laden (Modul-Form, CLI fehlt):
   `python3 -m yt_dlp -f bestaudio -x --audio-format m4a -o "<ingest>/<ID>/audio.%(ext)s" "https://youtu.be/<ID>"`
   Bei PO-Token-Fehler: `--extractor-args "youtube:player_client=web_safari,android"` anhängen, sonst `[BLOCKIERT]` in eine `STATUS.txt` im Ordner, weiter.
3. Transkribieren (faster-whisper, model `small`, Sprache auto): Output `<ingest>/<ID>/TRANSCRIPT.md` mit Timestamps (`[mm:ss] text`).
4. `<ingest>/<ID>/audio.m4a` NICHT committen (groß) — füge `Verein*/40-Vorbilder/ingest/**/audio.*` zu `.gitignore` hinzu. TRANSCRIPT.md committen.
5. Wenn alle 5 fertig: in `40-Vorbilder/INDEX.md` Spalte "Transkript: ja/nein" ergänzen.

Inhalt egal — wörtlich transkribieren. Diese 5 Videos zeigen AI-Video/Content-Workflows (Veo3/Google Flow, Claude-Code+YouTube, Channel-Cloning, Zoer AI) — Heinrich braucht die Schritt-für-Schritt-Abläufe für den Social-Orchestrator.

## Aufgabe B — Repo-Evals R5–R11 (mechanisch)
Pro Repo: `git clone --depth 1 <url> tools/_repo-eval/<name>` (ist gitignored), README + LICENSE lesen, dann 5-Zeilen-Verdikt anhängen an `apps/nova/agents/city/_knowledge/REPO-VERDICTS.md` (Datei anlegen falls fehlt, Tabellenkopf: `Repo | Sprache | Lizenz | Was | Verdikt(Bürger/Tool/Skip) | Säule`).
- R5 `https://github.com/HKUDS/ViMax`
- R6 `https://github.com/hardikpandya/stop-slop`
- R7 `https://github.com/NVIDIA/SkillSpector`
- R8 `https://github.com/phuryn/pm-skills`
- R9 `https://github.com/tinyhumansai/openhuman`
- R10 `https://github.com/chopratejas/headroom`
- R11 `https://github.com/can1357/oh-my-pi`
Verdikt-Regel: passt es zu (1) Geld verdienen (2) Content/UGC (3) Orchestrierung/Memory (4) leicht einbettbar Py/TS+offene Lizenz? Wenn ja → Bürger oder Tool + Säule. Sonst Skip + 1 Satz Grund. NICHT bauen, nur bewerten.

## Wenn fertig
Sag Heinrich Bescheid. R1–R4 + alle Design-/Orchestrator-Items macht Claude (Fable) selbst — NICHT anfassen.
