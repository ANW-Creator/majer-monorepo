---
wo_id: WO-08a
titel: Trading Firm Paperclip — Install + Env-Setup (Port 3100)
pillar: trading
model: sonnet
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/08_trading-firm-paperclip.md
---

# WO-08a: Trading Firm Paperclip — Install + Env-Setup

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/08_trading-firm-paperclip.md` — Manifest (Setup Phasen 0–4, Stack, Port 3100)

## Auftrag
Richte das Paperclip-Framework ein (MIT-Lizenz, port 3100) und konfiguriere alle Umgebungsvariablen fuer die Zero-Human-Trading-Firm. Kein Agent wird in diesem Schritt erstellt — nur das Fundament.

## Schritte

### Phase 0 — Env-Check
1. `node --version` (>= 18 erforderlich), `git --version`. Bei Fehlen: status=blockiert.
2. Anthropic API-Key vorhanden? Pruefe `echo $ANTHROPIC_API_KEY`. Wenn leer: Anleitung geben wie Heinrich ihn als Env-Var setzt (nie hardcoden).

### Phase 1 — Intake (5 Fragen an Heinrich, eine nach der anderen)
1. Name der Firm (wird zum Slug: z.B. `majer-trading-firm`)
2. Primaeres Ziel (z.B. "Aktien-Swing-Trading", "Krypto-Momentum")
3. Haupt-Strategie (z.B. RSI-Divergenz, Trend-Follow)
4. Team-Groesse (immer 6 — CEO + 5 Specialists)
5. Risk-Toleranz (konservativ / moderat / aggressiv → beeinflusst Sharpe/DD Thresholds in risk-thresholds.json)

### Phase 2 — Paperclip onboarden
```bash
npx paperclipai onboard
# org = <firm-slug aus Intake>
# port = 3100
```
Wenn interaktive Fragen erscheinen: Antworten aus Intake-Ergebnissen verwenden.

### Phase 3 — .env anlegen
Erstelle `~/<firm-slug>/.env`:
```
ANTHROPIC_API_KEY=  # aus Shell-Env, nie hardcoden
PAPERCLIP_PORT=3100
FIRM_SLUG=<slug>
PAPER_TRADING=true
```
Gitignore: `.env` in `~/<firm-slug>/.gitignore` eintragen.

## Fertig wenn
- Paperclip laeuft: `curl http://localhost:3100/health` antwortet 200.
- `~/<firm-slug>/.env` existiert (ohne echte Keys).
- Firm-Slug aus Intake gespeichert fuer naechste WOs.

## Output
- Paperclip-Installation (global npx)
- `~/<firm-slug>/.env`
- `~/<firm-slug>/.gitignore`

## Guardrails
- ANTHROPIC_API_KEY NIE in .env schreiben — aus Shell-Env lesen. Port 3100 nicht mit nova (3002) oder anderen Services kollidieren lassen (verify mit `lsof -i :3100`).
