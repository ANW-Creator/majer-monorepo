---
wo_id: WO-10b
titel: Airdrop Farm — 10 Wallets erzeugen + AES-256-GCM Verschluesselung
pillar: trading
model: sonnet
hitl: approve
risk: dual-use
status: offen
quelle: apps/nova/agents/city/10_airdrop-farm.md
---

# GESPERRT — Sybil-Airdrop-Farming. Laeuft NIE automatisch. Erst nach Heinrich + Rechts-Check (ToS-Bruch, Steuer/Recht DE).

# WO-10b: 10 Wallets + AES-256-GCM Verschluesselung

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/10_airdrop-farm.md` — Manifest (Setup Steps 4–5, Encryption, WAIT-GATE)

## Auftrag
Erzeuge 10 Wallets (W00–W09) mit jeweils eigener Personality/Timezone/Pattern und verschluessele alle Private-Keys mit AES-256-GCM hinter einem Master-Key. KEIN echtes ETH wird bewegt.

Voraussetzung: WO-10a abgeschlossen + legal-guardrail Freigabe.

## Schritte

### Step 4 — ENCRYPTION_KEY setzen
```bash
# 32-Byte Hex generieren (lokal, NIE online)
openssl rand -hex 32
# Ergebnis in .env eintragen
echo "ENCRYPTION_KEY=<generierter-key>" >> ~/airdrop-farm/.env
```
`.env` in `.gitignore` eintragen.

### Step 5 — 10 Wallets erzeugen
```bash
cd ~/airdrop-farm
npx tsx src/index.ts
```
Das Script erzeugt W00–W09. Jedes Wallet bekommt:
- Eigene Personality (z.B. "Early Adopter", "DeFi Degen")
- Eigene Timezone (zufaellig aus UTC-Liste)
- Eigenes Activity-Pattern (random Delays 15min–4h)

**WAIT-GATE (PFLICHT vor Weiter):**
- Alle 10 Mnemonics OFFLINE sichern (kein Screenshot, kein Cloud)
- Heinrich bestaetigt: "Alle 10 Mnemonics offline gesichert"
- Erst nach Bestaetigung weiter zu WO-10c

### Wallet-Datei-Struktur
```
~/airdrop-farm/wallets/
  W00.enc  # AES-256-GCM verschluesselt
  W01.enc
  ...
  W09.enc
```
Private Keys NIE im Klartext speichern.

## Fertig wenn
- 10 `.enc`-Dateien in `wallets/`.
- Alle 10 Mnemonics von Heinrich offline gesichert bestaetigt.
- `.env` hat `ENCRYPTION_KEY` (leer in Repo, nur lokal).

## Output
- `~/airdrop-farm/wallets/W00.enc` bis `W09.enc`
- `~/airdrop-farm/.env` (mit ENCRYPTION_KEY)

## Guardrails
- KEIN Funding bis WAIT-GATE bestaetigt. Mnemonics NIE loggen. Nur `.enc`-Dateien, nie Klartext-Keys.
