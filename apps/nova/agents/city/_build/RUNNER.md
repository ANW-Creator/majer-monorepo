# Self-Runner — Anti-Crash Protokoll

Du (Claude) wirst per Cron gefeuert. Arbeite GENAU EIN Item ab, dann STOPP. Nicht mehrere. Das ist der Crash-Schutz.

## Ablauf pro Firing
1. `cd /Users/heinrich/dev/majer-monorepo` und sicherstellen Branch = `feat/agent-city` (`git checkout feat/agent-city`).
2. `apps/nova/agents/city/_build/QUEUE.md` lesen. Erstes `[ ]`-Item finden (oben→unten, Phase K vor R vor S vor F).
3. Item auf `[~]` setzen.
4. NUR dieses eine Item ausführen. Regeln:
   - Bounded. Keine Datei > nötig. Nicht massenhaft Files in Kontext laden (CLAUDE.md-Regel).
   - Repos: immer `git clone --depth 1` nach `tools/_repo-eval/<name>`. Bei >100MB oder Fehler: `[!]` + Grund, weiter.
   - Kein echtes Geld, kein externes Publishing, keine irreversiblen Aktionen. Alles HITL-gated (Heinrich). Nur Files/Scaffold/Eval/Clone.
   - Secrets: nie hardcoden. `.env`-Referenz.
5. Item auf `[x]` setzen (oder `[!]` mit Grund).
6. `git add -A && git commit -m "city: <item-id> <kurz>"` (commit erlaubt = Checkpoint, kein push).
7. STOPP. Keine weiteren Items. Kein Vorgriff.

## Wenn QUEUE leer (alle K+R+S `[x]`)
→ Item F1: Cron via CronDelete löschen, Build-Zusammenfassung schreiben, Heinrich finale Frage stellen. Dann stopp.

## Bei Unsicherheit / Blocker
`[!]` setzen mit einer Zeile Grund in QUEUE, committen, nächstes Firing nimmt nächstes Item. Nie raten bei rechtlich/Geld/Säulen-Trennung → an Heinrich eskalieren (in `_build/ESCALATIONS.md` notieren).

## Update 2026-06-12 — Modell-Politik + Cron retired
- Session-Cron d24e0452 GELÖSCHT (lud das 173-S-PDF jede Runde neu → Fable-Drain).
- Modell-Tiering: Fable = nur Denken/Design/Verdikte/Orchestrator. Mechanik (clone/download/transkribieren/scaffold) → Haiku/Sonnet-Subagent ODER Codex (CODEX-BRIEF.md). Subagenten IMMER mit vollständigem self-contained Prompt spawnen (nie abgeschnitten).
- Autonomer Fortschritt jetzt über Codex (lokal, kostet kein Fable) + on-demand Fable-Design. QUEUE.md bleibt Single Source of Build-Truth.
