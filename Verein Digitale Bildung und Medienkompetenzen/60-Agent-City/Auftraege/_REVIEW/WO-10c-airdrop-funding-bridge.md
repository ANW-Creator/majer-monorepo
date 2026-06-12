---
wo_id: WO-10c
titel: Airdrop Farm — Funding + Bridge + Wallet-Distribution
pillar: trading
model: sonnet
hitl: approve
risk: dual-use
status: offen
quelle: apps/nova/agents/city/10_airdrop-farm.md
---

# GESPERRT — Sybil-Airdrop-Farming. Laeuft NIE automatisch. Erst nach Heinrich + Rechts-Check (ToS-Bruch, Steuer/Recht DE).

# WO-10c: Funding + Bridge + Wallet-Distribution

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/10_airdrop-farm.md` — Manifest (Setup Steps 6–7, Kosten/Risk, fund-all-chains/distribute-wallets)

## Auftrag
Beschreibt die Schritte zum Funding und Bridging der 10 Wallets auf 3 Chains (MegaETH, Abstract, Unichain). Kein Schritt laeuft automatisch — alle TX sind manuell Heinrich-gesteuert.

Voraussetzung: WO-10b abgeschlossen, alle Mnemonics gesichert, legal-guardrail Freigabe erteilt.

## Schritte

### Step 6 — W00 funden (Haupt-Wallet)
**Kosten-Einschaetzung:**
- 0.05–0.1 ETH (Mainnet) fuer W00
- Gas: ~$1–3/Tag bei 3 Runs
- VPS: ~$5/mo

Heinrich transferiert manuell 0.05–0.1 ETH zu W00-Adresse (aus W00.enc auslesen):
```bash
npx tsx src/decrypt-address.ts W00
# Zeigt W00-Public-Address (kein Private Key)
```

**RISIKO-HINWEIS:** Kann ETH verlieren ohne Airdrop. Kein garantierter Return.

### Step 7 — Bridge + Distribution
Alle Schritte manuell ausfuehren (kein Auto-Run):
```bash
# Balances pruefen
npx tsx src/check-all-balances.ts

# Bridge auf alle 3 Chains (via Relay)
npx tsx src/fund-all-chains.ts

# ETH von W00 auf W01–W09 verteilen
npx tsx src/distribute-wallets.ts
```
Jeder Script laeuft einmal, zeigt Plan, wartet auf manuelle Bestaetigung vor Ausfuehrung.

### Balance-Check nach Distribution
```bash
npx tsx src/check-all-balances.ts
```
Erwartung: alle 10 Wallets haben ETH auf MegaETH, Abstract, Unichain.

## Fertig wenn
- Alle 10 Wallets haben Guthaben auf allen 3 Chains.
- `check-all-balances.ts` zeigt keine Null-Balances.
- Kein Schritt wurde automatisch ausgefuehrt — alles manuell bestaetigt.

## Output
- ETH-Distribution auf VPS-Wallets (live, irreversibel)

## Guardrails
- Jeder Script benoetigt manuelle Bestaetigung. Nie `--yes` oder `--force`. ETH-Verlust moeglich. Nur Farming-Betraege (nie groessere Summen). Alle Wallets strikt von Haupt-Wallet getrennt.
