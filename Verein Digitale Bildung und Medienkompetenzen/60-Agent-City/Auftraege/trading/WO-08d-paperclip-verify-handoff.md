---
wo_id: WO-08d
titel: Trading Firm Paperclip — Verify (skipPermissions+cwd) + Board-Handoff
pillar: trading
model: haiku
hitl: notify
risk: none
status: offen
quelle: apps/nova/agents/city/08_trading-firm-paperclip.md
---

# WO-08d: Paperclip — Verify + Board-Handoff

## Kontext (minimal — nur DAS lesen, nicht alles)
- `apps/nova/agents/city/08_trading-firm-paperclip.md` — Manifest (Phase 9, Verify-Checks, CEO-Delegation curl-commands)

## Auftrag
Verifiziere dass alle 6 Agenten korrekt konfiguriert sind (skipPermissions=false, cwd korrekt) und stelle die Delegation-Mechanik sicher. Danach: Board-Handoff an Heinrich mit CLI-Kurzbefehlen fuer den taeglichen Betrieb.

Voraussetzung: WO-08c abgeschlossen, alle Agenten laufen.

## Schritte

### Phase 9 — Verify-Checks
1. Fuer jeden der 6 Agenten via Paperclip-API pruefen:
   - `dangerouslySkipPermissions = false` (MUSS false sein)
   - `cwd` zeigt auf `~/<firm-slug>/`
   - Agent-ID in `config/agent-ids.json` stimmt mit Paperclip-DB ueberein
2. Delegation-Test (CEO an Research):
   ```bash
   # Task erstellen
   curl -X POST http://localhost:3100/tasks \
     -d '{"title": "Research-Test", "assigneeAgentId": "<research-id>"}'
   
   # Comment mit @mention (weckt den Agenten)
   curl -X POST http://localhost:3100/tasks/<task-id>/comments \
     -d '{"body": "@research Bitte scanne TradingView-Ideas fuer RSI-Strategien."}'
   ```
3. Pruefe ob Research-Agent antwortet (max 60s warten).

### Board-Handoff Dokument
Schreibe `~/<firm-slug>/BOARD-BRIEF.md` (fuer Heinrich):
```markdown
# Trading Firm — Board-Handoff

## Taeglich
- Paperclip oeffnen: `open http://localhost:3100`
- CEO fragen: "Board-Brief fuer heute?"

## Woechtentlich
- CEO: "Woechentlichen Board-Brief erstellen"
- Cost Optimizer: "Token-Report der letzten 7 Tage"

## Vor Live-Trading (PFLICHT-Checkliste)
1. Risk-Agent: alle Thresholds bestanden?
2. Paper-Trading >= 30 Tage geloggt?
3. Board-Freigabe schriftlich in Paperclip?
4. .env: PAPER_TRADING=false setzen (nur Heinrich)

## Neue Firma hinzufuegen (Skalierung)
- npx paperclipai onboard --org <neue-firm>
- Alle WO-08a bis WO-08d wiederholen
- Research-Agent teilt Briefe mit erster Firma (via shared ~/strategies/)
```

## Fertig wenn
- Alle 6 Agenten: `skipPermissions=false` bestaetigt.
- Delegation-Test: CEO → Research mit @mention hat funktioniert.
- `BOARD-BRIEF.md` vorhanden.

## Output
- `~/<firm-slug>/BOARD-BRIEF.md`

## Guardrails
- Bei Verify-Fehler (skipPermissions=true gefunden): sofort stoppen, status=blockiert, eskalieren. Kein echtes Geld in diesem Schritt.
