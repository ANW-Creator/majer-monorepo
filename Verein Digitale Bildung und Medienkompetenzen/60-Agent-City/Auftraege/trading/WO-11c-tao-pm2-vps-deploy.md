---
wo_id: WO-11c
titel: Bittensor TAO — PM2 Ecosystem + VPS 24/7 Deploy
pillar: trading
model: sonnet
hitl: approve
risk: none
status: offen
quelle: apps/nova/agents/city/11_bittensor-tao.md
---

# WO-11c: Bittensor TAO — PM2 Ecosystem + VPS Deploy

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/11_bittensor-tao.md` — Manifest (Phase 7, PM2 ecosystem, caffeinate, Hostinger VPS ~$5/mo)

## Auftrag
Richte PM2 als Prozessmanager fuer den TAO-Monitor ein und deploye auf Hostinger VPS (Ubuntu 22.04) fuer 24/7-Betrieb. Lokal: caffeinate (mac) als Alternative.

Voraussetzung: WO-11a und WO-11b abgeschlossen.

## Schritte

### Phase 7 — PM2 ecosystem.config.js
Erstelle `~/tao-farm/ecosystem.config.js`:
```javascript
module.exports = {
  apps: [
    {
      name: "tao-monitor",
      script: "python3",
      args: "tao_monitor.py",
      cwd: "/home/<user>/tao-farm",
      cron_restart: "0 * * * *",   // stuendlich
      watch: false,
      env: {
        // Keys werden aus System-ENV geladen, nicht hier
      }
    },
    {
      name: "tao-alerts",
      script: "python3",
      args: "tao_alerts.py",
      cwd: "/home/<user>/tao-farm",
      cron_restart: "0 * * * *",   // stuendlich
      watch: false
    }
  ]
};
```

### VPS Deploy
```bash
# Dateien auf VPS kopieren
rsync -av --exclude='.env' ~/tao-farm/ user@<vps-ip>:~/tao-farm/

# Auf VPS: .env manuell setzen (Heinrich)
ssh user@<vps-ip> "nano ~/tao-farm/.env"

# PM2 installieren + starten
ssh user@<vps-ip> "npm install -g pm2 && cd ~/tao-farm && pm2 start ecosystem.config.js"

# PM2 beim Reboot starten
ssh user@<vps-ip> "pm2 startup && pm2 save"
```

### Lokal (mac) — caffeinate Alternative
Wenn VPS nicht sofort verfuegbar:
```bash
caffeinate -i python ~/tao-farm/tao_monitor.py &
```
Dokumentiere in `~/tao-farm/README-LOCAL.md`.

### Verifikation
```bash
ssh user@<vps-ip> "pm2 status"
# Erwartung: tao-monitor und tao-alerts running
ssh user@<vps-ip> "pm2 logs tao-monitor --lines 20"
```

## Fertig wenn
- `pm2 status` zeigt beide Prozesse als "online".
- `pm2 logs tao-monitor` zeigt stuendliche Monitor-Eintraege ohne Fehler.
- Telegram-Alert kommt an (erste Stunde nach Deploy).

## Output
- `~/tao-farm/ecosystem.config.js`
- PM2-Prozesse auf VPS (laufen 24/7)

## Guardrails
- .env NIE mit rsync uebertragen. Heinrich traegt Keys manuell auf VPS ein. Kein echtes TAO-Deploy in diesem WO. Tax-Hinweis: Staking-Rewards muessen getrackt werden (DE-Steuer).
