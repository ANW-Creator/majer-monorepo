---
wo_id: WO-05a
titel: Markov Regime — Skill-Verifikation + uv-Env Smoke-Test
pillar: trading
model: haiku
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/05_markov-regime.md
---

# WO-05a: Markov Skill-Verifikation + uv-Env Smoke-Test

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/05_markov-regime.md` — Manifest (Install, Module, Run-Befehl, Status-Hinweis)

## Auftrag
Der Markov-Regime-Skill existiert bereits lokal (`~/.claude/skills/markov-hedge-fund-method/`). Dieser WO prueft, ob die Installation korrekt ist und der First-Run (SPY 10y) sauber durchlaeuft. Nichts neu bauen — nur verifizieren und Blockers dokumentieren.

## Schritte
1. Pruefe ob `~/.claude/skills/markov-hedge-fund-method/` existiert und `~/.claude/skills/markov-2-hedge-fund-method/` (korrigierte Version).
2. Pruefe ob uv-managed venv vorhanden: `ls ~/.claude/skills/markov-hedge-fund-method/.venv` oder `uv venv list`.
3. Fuehre First-Run-Test aus:
   ```
   uv run python -m markov_hedge_fund_method.run --ticker SPY --years 10 --window 20
   ```
   Erwarteter Output: 3×3 Transition-Matrix + Stationary Distribution + Walk-Forward-Backtest (Sharpe + Max-DD).
4. Wenn hmmlearn fehlt: Smoke-Test mit `--no-hmm` Flag. Graceful-Degrade bestaetigen.
5. Ergebnis dokumentieren: welche Version (`markov-hedge-fund-method` vs `markov-2-hedge-fund-method`) ist korrekt und wird fuer City-Integration verwendet?

## Fertig wenn
- First-Run mit SPY 10y produziert valide 3×3 Matrix-Ausgabe ohne Fehler.
- Oder: Blocker klar dokumentiert (fehlende Deps, falsche Python-Version, etc.) und status=blockiert gesetzt.
- Verwendete Skill-Version festgehalten.

## Output
- Kein neuer Code. Nur Verifikations-Protokoll (als Kommentar am Ende dieser WO oder in `state/`).

## Guardrails
- Keine neue Installation, kein Re-Install ausser bei explizitem Blocker. Nur lesen und testen.
