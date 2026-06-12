---
wo_id: WO-11b
titel: Bittensor TAO — tao_deploy/monitor/alerts Scripts schreiben
pillar: trading
model: sonnet
hitl: approve
risk: none
status: offen
quelle: apps/nova/agents/city/11_bittensor-tao.md
---

# WO-11b: Bittensor TAO — Core Scripts (deploy/monitor/alerts)

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/11_bittensor-tao.md` — Manifest (Phasen 4–6, Script-Specs, Alert-Milestones, Deps)

## Auftrag
Schreibe die drei Kern-Scripts fuer das TAO-System: `tao_deploy.py` (Dry-Run, manuelles CONFIRM), `tao_monitor.py` (stuendlich, GBP-Value, Log-Rotation), `tao_alerts.py` (Price-Milestones, Drawdown, Telegram). Kein echtes TAO wird bewegt.

Voraussetzung: WO-11a abgeschlossen, `~/tao-farm/.env` vorhanden.

## Schritte

### Phase 4 — tao_deploy.py (Dry-Run-Script)
Erstelle `~/tao-farm/tao_deploy.py`:
- Liest `config/strategy.json` + `config/hotkeys.json`.
- **Dry-Run zuerst:** Zeigt jeden geplanten TX mit Subnet + Betrag + Hotkey an.
- Fuer jeden TX: wartet auf "CONFIRM" Eingabe (kein `-y`, kein automatisches Bestaetigen).
- Nach jeder TX: 3s Pause (kein Spam).
- Loggt jeden TX in `logs/deploy.jsonl` (timestamp, subnet, amount, hotkey, status).
- Bei Fehler: stop + einzeilige Fehlermeldung.

```python
# Pflicht-Kommentar am Anfang:
# NEVER run with -y or --yes flag. Each TX requires manual CONFIRM.
# Dry-run: python tao_deploy.py --dry-run
# Live-run: python tao_deploy.py  (dann CONFIRM pro TX)
```

### Phase 5 — tao_monitor.py (stuendlich)
Erstelle `~/tao-farm/tao_monitor.py`:
- Stuendlich ausfuehren (via PM2 in WO-11c).
- Liest aktuelle Subnet-Positionen via `btcli` oder Bittensor-Python-SDK.
- Rechnet Wert in GBP um (CoinGecko API `COINGECKO_API_KEY` aus .env).
- Schreibt Status in `logs/monitor.jsonl` (timestamp, positions, total_gbp, total_tao).
- Log-Rotation: 7 Tage behalten, aeltere loeschen.

### Phase 6 — tao_alerts.py (Telegram-Alerts)
Erstelle `~/tao-farm/tao_alerts.py`:
Triggert Telegram-Alert bei:
- **Price-Milestones:** $500 / $3.000 / $10.000 / $30.000
- **Multiplier:** 2x / 5x / 10x / 25x (relativ zu `COST_BASIS_GBP`)
- **Drawdown:** -30% vom Hoch
- **Alpha-Spike:** einzelne Subnet > +20% in 24h
- **Deploy-Window:** Wert ueberschreitet `DEPLOY_TRIGGER_USD`
- Optional: Nitter Twitter-Watcher fuer TAO-Nachrichten (nur wenn API vorhanden)

Telegram-Send-Funktion via `requests` (kein python-telegram-bot dependency):
```python
def send_telegram(msg: str):
    url = f"https://api.telegram.org/bot{BOT_TOKEN}/sendMessage"
    requests.post(url, json={"chat_id": CHAT_ID, "text": msg})
```

## Fertig wenn
- Alle 3 Scripts kompilierbar (`python -m py_compile tao_deploy.py tao_monitor.py tao_alerts.py`).
- `tao_deploy.py --dry-run` laeuft ohne Fehler und zeigt geplante TXs (ohne echtes Geld).
- `tao_monitor.py` laeuft ohne Fehler (auch wenn keine Positionen: leerer Log-Eintrag).
- `tao_alerts.py` sendet Test-Telegram-Nachricht.

## Output
- `~/tao-farm/tao_deploy.py`
- `~/tao-farm/tao_monitor.py`
- `~/tao-farm/tao_alerts.py`

## Guardrails
- tao_deploy.py darf NIE ein `-y`-Flag haben. Jeder TX erfordert manuelle Eingabe. Kein echtes TAO in diesem WO. Mnemonic NIE lesen oder loggen.
