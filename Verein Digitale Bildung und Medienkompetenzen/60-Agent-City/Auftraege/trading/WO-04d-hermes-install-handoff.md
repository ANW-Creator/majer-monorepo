---
wo_id: WO-04d
titel: Hermes Self-Improving — Hermes-Brain Install + Handoff
pillar: trading
model: codex
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/04_hermes-self-improving.md
---

# WO-04d: Hermes-Brain Install + Handoff

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/04_hermes-self-improving.md` — Manifest (Phase 6–7, Installer-URL, PATH-Refresh, Briefing-Text)

## Auftrag
Installiere Hermes (Nous Research open agent) lokal als Brain fuer das Trading-System. Hermes wird ZULETZT installiert — erst wenn Railway laeuft (WO-04c abgeschlossen). Danach: Hermes mit Briefing starten und Handoff-Signal ausgeben.

Voraussetzung: WO-04c abgeschlossen, Railway-Deployment laeuft.

## Schritte

### Phase 6 — Hermes installieren
1. OS erkennen:
   - **macOS/Linux:** `curl -fsSL https://install.hermes.ai/install.sh | bash`
   - **Windows:** `iwr https://install.hermes.ai/install.ps1 | iex`
2. PATH sofort aktualisieren (in-place refresh, kein neues Terminal-Fenster):
   - macOS/Linux: `export PATH="$HOME/.hermes/bin:$PATH"` + in `~/.zshrc` oder `~/.bashrc` verankern.
   - Windows: `$env:PATH += ";$HOME\.hermes\bin"`
3. Bestaetigung: `hermes --version` (muss ohne Fehler antworten).

### Phase 7 — Handoff
1. Hermes starten: `hermes`
2. Folgendes Briefing in Hermes einfuegen (exakt so):
   ```
   Du bist der Brain eines selbst-verbessernden Trading-Workers.
   Railway-Loop laeuft unter ~/hermes-trading/. Alle 30min: railway logs abrufen.
   Bei N closed trades (aus goal.yaml): reflect.py --hermes ausfuehren.
   Danach: GENAU EINE Variable in strategy.yaml aendern (one_variable_only: true).
   Hypothese in state/hypotheses_v{N}.md festhalten.
   Nie mehr als eine Variable pro Zyklus. Scientific method.
   ```
3. Warten bis Hermes antwortet und den Loop bestaetigt.
4. Stop-Signal ausgeben: "Handoff abgeschlossen — Human uebernimmt Monitoring."

## Fertig wenn
- `hermes --version` laeuft fehlerfrei.
- Hermes hat Briefing bestaetigt.
- `reflect.py --hermes` faellt nicht mehr auf --fallback zurueck (Hermes-Integration aktiv).

## Output
- `~/.hermes/bin/hermes` (lokal installiert)
- Hermes laeuft und kennt den Loop-Kontext.

## Guardrails
- Hermes darf KEINE Direktverbindung zu Live-Exchange haben. Schreibzugriff nur in `~/hermes-trading/state/` und `~/hermes-trading/agents/`. Nie `I_ACCEPT_RISK=true` setzen ohne explizite Heinrich-Freigabe. Bei Install-Fehler: status=blockiert + genaue Fehlermeldung eskalieren.
