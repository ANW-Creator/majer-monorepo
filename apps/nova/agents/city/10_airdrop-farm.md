# 10 — Jackson Airdrop Farm (10 Wallets)

- **Säule:** Trading (high-risk Sub-Säule)
- **Typ:** On-chain Activity-Farm
- **Quelle:** PDF S.147–161
- **Job:** 10 Wallets farmen MegaETH + Abstract + Unichain (Chains mit höchster Airdrop-Chance 25/26). Alle 8h realistische On-chain-Aktivität: wrap/unwrap ETH, swap ETH↔USDC Uniswap v3, Contract-Deploy, Bridge via Relay. Baut echte TX-History → Airdrop-Qualifikation.

## Was
- 10 Wallets, je eigene Personality/Timezone/Pattern/Delays (≈ je eine kleine soul).
- 3 Chains gleichzeitig, 3 Runs/Tag (8/14/20 UTC).
- AES-256-GCM verschlüsselte Private-Keys hinter Master-Key.
- Security-Agent randomisiert+validiert jede TX (unter Sybil-Threshold).
- Telegram-Alert alle 8h. Hostinger VPS 24/7 (PM2).

## Setup (10 Steps)
1 Prereqs (node20/git/ssh) · 2 clone `Jackson-airdrop-farmer` · 3 npm i · 4 ENCRYPTION_KEY (32-byte hex) + `.env` · 5 `npx tsx src/index.ts` → 10 Wallets W00–W09 (**Mnemonic offline backup, Wait-Gate YES**) · 6 W00 funden (0.05–0.1 ETH mainnet) · 7 bridge+distribute (`fund-all-chains.ts`, `distribute-wallets.ts`, `check-all-balances.ts`) · 8 Telegram (BotFather+userinfobot) · 9 Hostinger VPS deploy (scp+pm2 ecosystem.config.cjs) · 10 Test-Run `scheduled-farm.ts`.

## Kosten/Risk
~0.05–0.1 ETH funding, VPS ~$5/mo, gas ~$1–3/Tag. Upside historisch $50–$10k+/Wallet × 10 × 3 = 30 Positionen. **Kann ETH verlieren ohne Airdrop.**

## Deps
node20, ethers.js/tsx, Telegram, Hostinger VPS (Ubuntu 22.04), 0.05–0.1 ETH.

## City-Integration
- Tab: 10-Wallet-Grid + Chain-Status + Telegram-Feed. **Strikt getrennt** (dedizierte Wallets, nur Farming-Beträge).
- HITL: Heinrich fundet/genehmigt. Höchstes Risiko-Bürger → klares Warn-Badge im Dashboard.
- **DE-Recht-Check nötig:** Sybil-Farming + Steuer auf Airdrops. legal-guardrail vor Aktivierung.
