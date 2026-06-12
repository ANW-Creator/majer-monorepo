---
wo_id: WO-07c
titel: Daily-Feed-Video — Cron-Setup (Mac launchd + VPS 24/7 Option)
pillar: commercial
model: sonnet
hitl: approve
risk: none
status: offen
quelle: apps/nova/agents/city/07_daily-feed-video.md
---

# WO-07c: Daily-Feed Cron-Setup

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/07_daily-feed-video.md` — Manifest (Phase 7: Cron 7:00, VPS optional)

## Auftrag
Schreibe die Cron/Scheduling-Dateien für den Daily-Feed-Video-Agenten. Ziel: `daily-run.md` läuft täglich um 07:00 Uhr automatisch. Zwei Varianten: Mac (launchd plist) und optionale Hostinger-VPS-Ergänzung (crontab). Dieser WO setzt WO-07a und WO-07b voraus.

## Schritte
1. Schreibe `apps/nova/agents/city/citizens/daily-feed/install/schedule_mac.sh`:
   - Erstellt launchd plist unter `~/Library/LaunchAgents/com.heinrichmajer.daily-feed.plist`.
   - Plist: StartCalendarInterval (Hour=7, Minute=0), ProgramArguments: `claude --dangerously-skip-permissions run daily-run.md`, WorkingDirectory: Pfad zu `citizens/daily-feed/`, StandardOutPath + StandardErrorPath zu `logs/`.
   - `launchctl load` am Ende.
   - Idempotent: prüft ob plist schon existiert.
2. Schreibe `apps/nova/agents/city/citizens/daily-feed/install/schedule_linux.sh`:
   - Fügt crontab-Eintrag ein: `0 7 * * * cd <path> && claude --dangerously-skip-permissions run daily-run.md >> logs/cron.log 2>&1`
   - Idempotent: prüft ob Eintrag schon in crontab.
3. Schreibe `apps/nova/agents/city/citizens/daily-feed/install/uninstall_mac.sh` (launchctl unload + plist löschen).
4. Ergänze `README.md` (aus WO-07a) um Install-Sektion: erst `daily-run.md` manuell testen, dann schedule_mac/linux ausführen.

## Fertig wenn
- 3 Install-Scripts existieren und sind syntaktisch korrekt (bash -n prüfen).
- Scripts sind idempotent.

## Output
- `apps/nova/agents/city/citizens/daily-feed/install/schedule_mac.sh`
- `apps/nova/agents/city/citizens/daily-feed/install/schedule_linux.sh`
- `apps/nova/agents/city/citizens/daily-feed/install/uninstall_mac.sh`

## Guardrails
- Scripts nicht ausführen — nur schreiben. Kein echter API-Call. Bei VPS-Deploy: Heinrich muss SSH-Key und VPS-IP manuell eintragen (Placeholder im Script).
