---
wo_id: WO-04c
titel: Hermes Self-Improving — Railway Deploy + First Reflection
pillar: trading
model: sonnet
hitl: approve
risk: none
status: offen
quelle: apps/nova/agents/city/04_hermes-self-improving.md
---

# WO-04c: Railway Deploy + First Reflection

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/04_hermes-self-improving.md` — Manifest (Phase 4–5, Railway-CLI-Befehle, Volume-Mount, Referral-Code)

## Auftrag
Deploye den Hermes-Trading-Worker auf Railway (cloud, 24/7) und fuehre die erste Reflexion im Fallback-Modus durch. Das ist der erste Schritt mit Cloud-Ressourcen — daher hitl: approve.

Voraussetzung: WO-04a und WO-04b abgeschlossen.

## Schritte

### Phase 4 — Railway Deploy
1. Railway-Account anlegen (falls noch nicht vorhanden) ueber `https://railway.com?referralCode=TSXivW` — **dieser Referral-Code ist load-bearing, nicht weglassen**.
2. Railway CLI installieren: `npm install -g @railway/cli`
3. Login: `railway login`
4. Im Verzeichnis `~/hermes-trading/`: `railway init`
5. Volume anlegen: Name `hermes-state`, Mount-Pfad `/app/state`
6. Umgebungsvariablen setzen (via Railway Dashboard oder CLI):
   - `PAPER_TRADING=true`
   - `I_ACCEPT_RISK=false`
   - `ANTHROPIC_API_KEY=` (aus Heinrich's Secrets)
7. Deploy: `railway up --detach`
8. Logs beobachten: `railway logs --tail` — warten bis "heartbeat" erscheint.

### Phase 5 — First Reflection (Fallback)
1. `--fallback` forcen: `railway run python reflect.py --fallback`
2. 3 Result-Files vom Volume runterladen und oeffnen:
   - `state/strategy_v02.yaml` (aktualisierte Strategie)
   - `state/hypotheses_v01.md` (Hermes' erste Hypothese)
   - `logs/trades.jsonl` (simulierte Trades)
3. Inhalt der drei Dateien in der Konsole ausgeben und an Heinrich rapportieren.

## Fertig wenn
- `railway logs` zeigt "heartbeat" Eintraege.
- `state/strategy_v02.yaml` existiert (Version von v01 auf v02 gebumpt).
- `state/hypotheses_v01.md` existiert mit mindestens einem Satz Analyse.
- Keine Deploy-Errors im Railway Dashboard.

## Output
- Railway-Projekt in Heinrich's Account (remote)
- `state/strategy_v02.yaml` (auf Railway Volume)
- `state/hypotheses_v01.md` (auf Railway Volume)

## Guardrails
- `PAPER_TRADING=true` und `I_ACCEPT_RISK=false` MUESSEN als Railway-Env-Vars gesetzt sein bevor Deploy. Nie `railway up` ohne diese Flags. Referral-Code exakt wie angegeben verwenden. Kein echtes Geld in diesem Schritt.
