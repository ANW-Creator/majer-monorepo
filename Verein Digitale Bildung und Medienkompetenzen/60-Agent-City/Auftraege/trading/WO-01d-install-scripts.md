---
wo_id: WO-01d
titel: Insider Routines — Install-Scripts (Mac/Linux/Windows) + .env.example + Portfolio-Config
pillar: trading
model: haiku
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/01_insider-routines.md
---

# WO-01d: Install-Scripts + Konfigurationen

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/01_insider-routines.md` — Manifest (Files-Sektion, Config/Deps, Schedules-Tabelle)

## Auftrag
Schreibe alle Installations- und Konfigurations-Dateien für die Insider-Routines-Suite. Setzt WO-01a, WO-01b, WO-01c voraus (die eigentlichen Scripts müssen existieren). Diese WO deckt nur Setup-Infrastruktur.

## Schritte
1. **`config/.env.example`** — mit erklärenden Kommentaren, keine echten Werte:
   ```
   ANTHROPIC_API_KEY=
   GMAIL_USER=
   GMAIL_APP_PASSWORD=      # Google App-Passwort, NICHT Google-Login
   GMAIL_TO=                # optional, default = GMAIL_USER
   TELEGRAM_BOT_TOKEN=      # optional
   TELEGRAM_CHAT_ID=        # optional
   SOPHIE_MIN_AGREE=3
   SOPHIE_WINDOW_DAYS=7
   SCOUT_MODEL=claude-sonnet-4-5
   FAST_MODEL=claude-haiku-4-5
   DEEP_MODEL=claude-opus-4-7
   ETHERSCAN_API_KEY=       # optional, für maya.py
   WHALE_ALERT_API_KEY=     # optional, für maya.py
   ```

2. **`config/portfolio_target.example.json`** — Schema: `{"BTC": 30, "ETH": 20, "AAPL": 15, "cash": 35}` (Prozente, summieren zu 100).

3. **`config/portfolio_current.example.json`** — gleiches Schema, aktuelle Gewichtung.

4. **`install/schedule_mac.sh`** — launchd plists für alle 7 Agenten:
   - Eddie: täglich 06:00
   - Maggie: So 19:00
   - Frank: Mo 08:00
   - Maya: alle 6h (0 0,6,12,18 * * *)
   - Janet: täglich 17:00
   - Sophie + Ross: alle 30 min
   Idempotent (prüft ob plist schon geladen). `launchctl load` am Ende.

5. **`install/schedule_linux.sh`** — crontab-Einträge, gleiche Zeiten wie Mac. Idempotent.

6. **`install/uninstall_mac.sh`** — launchctl unload + plists löschen.

7. **`install/uninstall_linux.sh`** — entfernt crontab-Einträge.

## Fertig wenn
- 7 Dateien existieren. bash -n auf alle .sh ohne Fehler. .env.example enthält alle Variablen.

## Output
- `~/insider-routines/config/.env.example`
- `~/insider-routines/config/portfolio_target.example.json`
- `~/insider-routines/config/portfolio_current.example.json`
- `~/insider-routines/install/schedule_mac.sh`
- `~/insider-routines/install/schedule_linux.sh`
- `~/insider-routines/install/uninstall_mac.sh`
- `~/insider-routines/install/uninstall_linux.sh`

## Guardrails
- Keine echten Credentials. Scripts nur schreiben, nicht ausführen. Idempotent-Check in jedem Script.
