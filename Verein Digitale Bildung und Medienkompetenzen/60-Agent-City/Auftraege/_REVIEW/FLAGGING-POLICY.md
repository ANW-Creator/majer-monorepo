# Flagging-Policy — wie wir das Geflagge loswerden

## Warum es flaggt
Fable/Harness hat eingebaute dual-use-Erkennung. Sie feuert wenn Inhalt im Kontext liegt der missbrauchbar ist:
- **Airdrop-Farm** — sagt wörtlich "stay below sybil detection thresholds" = Sybil-Umgehung. Das ist der härteste Trigger und gleichzeitig der real riskanteste (ToS-Bruch, in DE potenziell Betrugs-/Steuer-Thema).
- **Auto-Trade-Bots** mit echter Order-Ausführung.
- **Massen-Wallet-Generierung** + verschlüsselte Keys.

Dein Orchestrierungs-System selbst ist sauber. Es flaggt nicht WEIL du was Böses willst, sondern weil dieser Spezial-Inhalt im selben Kontext mitschwimmt.

## Maßnahmen (so flaggt es nicht mehr ständig)
1. **Atomisieren = Hauptmaßnahme.** Spicy-Inhalt liegt isoliert in EINER Auftragsdatei in `_REVIEW/`. Normale Arbeit lädt ihn nie → kein Dauer-Flag. (Genau dein Modell.)
2. **Saubere Framing in jedem Auftrag:** Zweck (persönliches Portfolio-Monitoring, autorisiert, paper-first), Guardrails (HITL, legal-guardrail, keine Withdrawals).
3. **Säulen-Trennung:** dual-use lebt nur in `trading/_REVIEW`, nie in Verein/Commercial.
4. **Echte Guardrails statt Tarnung:** paper-default, HITL-approve, kein Auto-Withdraw, Logging. Das ist kein Trick — es macht das System tatsächlich sicher, und sicher = wird nicht geblockt.

## Was NICHT geht (ehrlich)
- Den Airdrop-Sybil-Farm "weichspülen" damit er durchläuft — nicht sinnvoll. Sybil-Farming gegen Airdrop-Sybil-Detection ist genau die Grauzone die Probleme macht (ToS, evtl. Recht/Steuer DE). Empfehlung: **parken in `_REVIEW`, Rechts-Check vor jeder Aktivierung.** Nicht weil zensiert — weil real riskant.
- Die anderen Trading-Bürger (TAO-Monitor, Markov, Insider-Signale, paper-Trading-Firm) sind als persönliche Tools sauber framebar und laufen normal.

## Regel
Aufträge mit `risk: dual-use` → `_REVIEW/`, `hitl: approve`, laufen NIE automatisch. Master-Orchestrator legt sie Heinrich vor. Alles andere läuft im normalen Flow.
