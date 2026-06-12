---
wo_id: WO-11d
titel: Bittensor TAO — City-Tab + Tax-Tracking DE
pillar: trading
model: fable
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/11_bittensor-tao.md
---

# WO-11d: Bittensor TAO — City-Tab Konfiguration + Tax-Tracking DE

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/11_bittensor-tao.md` — Manifest (City-Integration, Tax-Reminder, app/ugc/portfolio)

## Auftrag
Konfiguriere den City-Tab fuer TAO-Positionen und lege ein Tax-Tracking-System fuer deutsche Steuerpflicht an. Staking-Rewards sind in DE steuerbar — das muss von Anfang an mitgetrackt werden.

Voraussetzung: WO-11c abgeschlossen.

## Schritte

### 1. City-Tab Config
Erstelle `~/tao-farm/city-tab-config.json`:
```json
{
  "tab_title": "Bittensor TAO",
  "sections": [
    {
      "name": "TAO-Positionen (GBP/P&L)",
      "source": "logs/monitor.jsonl",
      "display": "latest_entry",
      "fields": ["total_gbp", "total_tao", "positions"]
    },
    {
      "name": "Alert-Log",
      "source": "logs/alerts.jsonl",
      "last_n": 10
    }
  ],
  "warn_badge": "HOECHSTES RISIKO — Airdrop/Staking. Kann ETH verlieren ohne Return.",
  "legal_notice": "Staking-Rewards steuerbar (DE). legal-guardrail vor Aktivierung."
}
```

### 2. Tax-Tracking Setup
Erstelle `~/tao-farm/tax/README.md` mit Erklaerung:
```markdown
# TAO Tax-Tracking — Deutschland

## Was getrackt werden muss
- Jeden Staking-Reward (Datum, TAO-Menge, EUR-Wert zum Zeitpunkt)
- Deploy-Transaktionen (Einstand in EUR)
- Withdrawal/Unstaking (Verauesserungsgewinn)

## Warum
Staking-Rewards = Einkuenfte aus sonstigen Leistungen (§22 EStG)
Verauesserung nach < 1 Jahr = steuerpflichtiger Gewinn

## Tool: tax_tracker.py
```
Erstelle `~/tao-farm/tax/tax_tracker.py`:
- Liest `logs/monitor.jsonl`.
- Berechnet stuendliche Reward-Differenz (Annaeherung).
- Schreibt `tax/rewards_log.csv` (Datum, TAO, EUR_Kurs, EUR_Wert).
- Jaehresabschluss: `python tax_tracker.py --year 2025` → `tax/annual_2025.csv`.

### 3. legal-guardrail Eintrag
Ergaenze `~/tao-farm/LEGAL-GATE.md`:
```markdown
# Legal Gate — Bittensor TAO (DE)

KEIN echtes TAO deployen ohne:
- [ ] legal-guardrail Skill ausgefuehrt (ToS Bittensor geprueft)
- [ ] Steuerberater: Staking-Rewards Behandlung DE besprochen
- [ ] Tax-Tracking aktiviert (tax_tracker.py laeuft)
```

## Fertig wenn
- `city-tab-config.json` vorhanden.
- `tax/tax_tracker.py` kompilierbar und erzeugt CSV-Ausgabe.
- `LEGAL-GATE.md` mit vollstaendiger Checkliste vorhanden.

## Output
- `~/tao-farm/city-tab-config.json`
- `~/tao-farm/tax/tax_tracker.py`
- `~/tao-farm/tax/README.md`
- `~/tao-farm/LEGAL-GATE.md`

## Guardrails
- Kein echtes TAO deployen bis LEGAL-GATE.md vollstaendig abgehakt. Tax-Tracking ist Pflicht, kein Optional.
