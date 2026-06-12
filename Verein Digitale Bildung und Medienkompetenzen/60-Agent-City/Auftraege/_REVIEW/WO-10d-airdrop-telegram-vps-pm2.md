---
wo_id: WO-10d
titel: Airdrop Farm — Telegram Setup + VPS PM2 Deploy + Test-Run
pillar: trading
model: sonnet
hitl: approve
risk: dual-use
status: offen
quelle: apps/nova/agents/city/10_airdrop-farm.md
---

# GESPERRT — Sybil-Airdrop-Farming. Laeuft NIE automatisch. Erst nach Heinrich + Rechts-Check (ToS-Bruch, Steuer/Recht DE).

# WO-10d: Telegram + VPS PM2 + Test-Run

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/10_airdrop-farm.md` — Manifest (Setup Steps 8–10, Telegram, PM2 ecosystem.config.cjs, scheduled-farm.ts)

## Auftrag
Konfiguriere Telegram-Alerts, deploye auf Hostinger VPS via PM2 und fuehre einen Test-Run durch. Das System laeuft dann 24/7 und faehrt alle 8h automatische On-Chain-Aktivitaet durch.

Voraussetzung: WO-10c abgeschlossen, Wallets funded.

## Schritte

### Step 8 — Telegram einrichten
1. BotFather: `/newbot` → Bot-Token erhalten.
2. userinfobot: Chat-ID erhalten.
3. In `~/airdrop-farm/.env` eintragen:
   ```
   TELEGRAM_BOT_TOKEN=<token>
   TELEGRAM_CHAT_ID=<chat-id>
   ```
4. Test-Nachricht: `npx tsx src/test-telegram.ts`

### Step 9 — Hostinger VPS Deploy
```bash
# Dateien auf VPS (ohne .env)
rsync -av --exclude='.env' --exclude='node_modules' \
  ~/airdrop-farm/ user@<vps-ip>:~/airdrop-farm/

# VPS: npm install + .env manuell
ssh user@<vps-ip> "cd ~/airdrop-farm && npm install"
ssh user@<vps-ip> "nano ~/airdrop-farm/.env"

# PM2 ecosystem.config.cjs
```

PM2-Konfiguration (`ecosystem.config.cjs`):
```javascript
module.exports = {
  apps: [{
    name: "airdrop-farm",
    script: "npx",
    args: "tsx src/scheduled-farm.ts",
    cwd: "/home/<user>/airdrop-farm",
    // Runs: 08:00, 14:00, 20:00 UTC
    cron_restart: "0 8,14,20 * * *",
    autorestart: false,
    watch: false
  }]
};
```

### Step 10 — Test-Run
```bash
ssh user@<vps-ip> "cd ~/airdrop-farm && npx tsx src/scheduled-farm.ts --test"
```
Erwarteter Test-Output:
- Jedes Wallet: wrap/unwrap ETH (simuliert), swap ETH↔USDC (simuliert), Contract-Deploy (simuliert), Bridge via Relay (simuliert).
- Security-Agent: prueft jede TX gegen Sybil-Threshold (randomisiert + validiert).
- Telegram-Alert nach Test-Run.

### Nach erfolgreichem Test: PM2 scharf schalten
```bash
ssh user@<vps-ip> "pm2 start ecosystem.config.cjs && pm2 save"
```

## Fertig wenn
- Test-Run ohne Fehler abgeschlossen.
- Telegram-Alert empfangen.
- PM2 laeuft auf VPS.

## Output
- `~/airdrop-farm/ecosystem.config.cjs`
- PM2 auf VPS (online, 3x/Tag)

## Guardrails
- Wallets sind strikt getrennt (nur Farming-Betraege). Keine Verbindung zu Heinrich's Haupt-Wallet. PM2 laeuft nur nach vollstaendiger legal-guardrail Freigabe. Bei Fehler: sofort stoppen, kein Re-Trigger.
