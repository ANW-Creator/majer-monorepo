---
wo_id: WO-10a
titel: Airdrop Farm — Prereqs + Repo klonen + npm install
pillar: trading
model: sonnet
hitl: approve
risk: dual-use
status: offen
quelle: apps/nova/agents/city/10_airdrop-farm.md
---

# GESPERRT — Sybil-Airdrop-Farming. Laeuft NIE automatisch. Erst nach Heinrich + Rechts-Check (ToS-Bruch, Steuer/Recht DE).

# WO-10a: Airdrop Farm — Prereqs + Repo klonen

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/10_airdrop-farm.md` — Manifest (Setup Steps 1–3, Deps, Chains)

## Auftrag
Richte die technische Basis fuer das Airdrop-Farming-System ein: Repo klonen, Abhaengigkeiten installieren. KEIN Wallet wird in diesem Schritt erstellt, KEIN echtes ETH bewegt.

Dieses WO ist gesperrt bis legal-guardrail + Heinrich-Freigabe.

## Schritte

### Step 1 — Prerequisite-Check
Pruefe auf dem Ziel-System (VPS):
- `node --version` >= 20 (`node20` erforderlich)
- `git --version`
- `ssh` Verbindung zu Hostinger VPS vorhanden

### Step 2 — Repo klonen
```bash
git clone https://github.com/jackson-airdrop-farmer \
  ~/airdrop-farm
cd ~/airdrop-farm
```

### Step 3 — npm install
```bash
npm install
```
Pruefe dass `ethers.js`, `tsx` und alle Deps vorhanden sind (`cat package.json`).

### Dokumentation
Erstelle `~/airdrop-farm/BLOCKED.md`:
```markdown
# GEBLOCKT

Dieses System laeuft NICHT automatisch.
Freigabe-Bedingungen:
- [ ] legal-guardrail Skill ausgefuehrt (ToS geprueft: MegaETH, Abstract, Unichain)
- [ ] Rechtsberatung DE: Sybil-Farming + Airdrop-Steuer besprochen
- [ ] Heinrich persoenliche Freigabe
```

## Fertig wenn
- `~/airdrop-farm/` existiert, `npm install` ohne Fehler.
- `BLOCKED.md` vorhanden.
- KEIN Wallet erstellt.

## Output
- `~/airdrop-farm/` (geklontes Repo, node_modules)
- `~/airdrop-farm/BLOCKED.md`

## Guardrails
- Kein Wallet-Create-Befehl. Kein Funding. Erst nach vollstaendiger Freigabe-Checkliste aus BLOCKED.md.
