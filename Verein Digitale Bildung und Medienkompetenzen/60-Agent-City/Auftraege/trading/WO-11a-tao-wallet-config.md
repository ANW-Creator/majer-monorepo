---
wo_id: WO-11a
titel: Bittensor TAO — Strategie-Wahl + Wallet + Config
pillar: trading
model: sonnet
hitl: approve
risk: none
status: offen
quelle: apps/nova/agents/city/11_bittensor-tao.md
---

# WO-11a: Bittensor TAO — Strategie-Wahl + Wallet + Config

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/11_bittensor-tao.md` — Manifest (Strategie-Wahl A/B/C, Phasen 0–3, Hotkey-Verifizierung, Wallet-Erstellung)

## Auftrag
Fuehre den TAO-Investment-Onboarding durch: Strategie-Wahl (A/B/C), Wallet-Erstellung, .env und Hotkey-Verifizierung. KEIN Deploy in diesem Schritt — kein echtes TAO wird gestaked.

## Schritte

### Phase 0 — Strategie-Wahl (AskUserQuestion)
Erklaere Heinrich die 3 Frameworks und frage welchen er waehlt:
- **A (Lewis/Mark Jeffrey):** Konservativ. 50% Root-Staking (SN0) + Chutes + Ridges + Targon + Hippius + Nova + Ko-Precog.
- **B (Siam Kidd/DSV Fund):** Aggressiv. 30% Root + mehr Alpha (Chutes/Ridges/Dippy/Nineteen/Hippius). SN11+SN19 Hotkeys selbst auf taostats.io verifizieren.
- **C (Custom):** Eigene Subnets + %. Heinrich gibt Subnets und Prozente an.

### Phase 1 — Config-Intake (eine Frage nach der anderen)
1. Coldkey-Name (z.B. `majer-coldkey`)
2. TAO-Menge die deployt werden soll (in TAO)
3. Cost-Basis in GBP (fuer P&L-Berechnung)
4. Telegram Bot-Token + Chat-ID (fuer Alerts, WO-11b)
5. Deploy-Trigger-Schwelle in USD (ab wann neues TAO deployt wird)
6. Dashboard gewuenscht? (ja/nein)

### Phase 2 — Wallet erstellen
```bash
btcli wallet create --wallet.name <coldkey-name>
```
**WAIT-GATE (PFLICHT):** Bevor weiter:
- 12-Wort-Mnemonic OFFLINE sichern (kein Screenshot, kein Cloud)
- Heinrich bestaetigt: "Mnemonic gesichert"
- Erst nach Bestaetigung weiter

### Phase 3 — .env + .gitignore
Erstelle `~/tao-farm/.env`:
```
COLDKEY_NAME=<coldkey-name>
TAO_AMOUNT=<betrag>
COST_BASIS_GBP=<betrag>
TELEGRAM_BOT_TOKEN=      # aus BotFather
TELEGRAM_CHAT_ID=        # aus userinfobot
DEPLOY_TRIGGER_USD=<betrag>
COINGECKO_API_KEY=       # kostenlos, optional
```
`~/tao-farm/.gitignore`: `.env`, `*.json` (Wallet-Dateien).

### Hotkey-Verifizierung (Modus B oder C)
Wenn Modus B oder C gewaehlt:
- Oeffne `https://taostats.io` in Anleitung beschreiben
- Jede Subnet-Hotkey-Adresse manuell auf taostats.io pruefen (Validatoren koennen migrieren)
- Hotkey-Adressen in `~/tao-farm/config/hotkeys.json` dokumentieren

## Fertig wenn
- Strategie dokumentiert in `~/tao-farm/config/strategy.json`.
- Wallet erstellt (`btcli wallet list` zeigt Coldkey).
- 12-Wort-Mnemonic von Heinrich bestaetigt (offline gesichert).
- `.env` Vorlage vorhanden (ohne echte Tokens — Heinrich traegt ein).

## Output
- `~/tao-farm/config/strategy.json`
- `~/tao-farm/config/hotkeys.json` (bei Modus B/C)
- `~/tao-farm/.env` (Template)
- `~/tao-farm/.gitignore`

## Guardrails
- KEIN Deploy ohne Mnemonic-Bestaetigung. Kein echtes TAO wird in diesem Schritt bewegt. Mnemonic NIE in Dateien. Tax-Hinweis: Staking-Rewards sind steuerbar in DE — tracken (kommt in WO-11d).
