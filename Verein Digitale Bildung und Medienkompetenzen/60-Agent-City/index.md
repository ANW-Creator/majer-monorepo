# Agent City

Menschlich lesbarer Wissensbereich fuer die Agenten-Stadt. Dieser Ordner ist Teil des bestehenden Obsidian-Vaults und bleibt die Single Source of Truth fuer Architekturentscheidungen, Rollen, Status und HITL-Notizen der Buerger.

## Saeulen

- [[Verein]] — gemeinnuetzige Vereinsarbeit, Bildung, Foerderung, DSGVO-sensible Prozesse
- [[Commercial]] — kommerzielle Automationen, Content-Produktion, UGC, Kunden-/Produktarbeit
- [[Trading]] — Trading-Research, Signal-Agenten, Backtests, Paper/Live-Gates
- [[Infra]] — Orchestrierung, Memory, Eventbus, Scheduler, Secrets-Grenzen

## Regeln

- Keine Secrets im Vault. Zugangsdaten bleiben in `.env`, Passwortmanagern oder isolierten Systemen.
- Jede Notiz traegt sichtbar eine Saeule, wenn sie von Agenten gelesen oder verarbeitet werden soll.
- Verein, Commercial und Trading bleiben daten- und identitaetsgetrennt.
- Publishing, Trading und externe Aktionen bleiben HITL-gated.

## Arbeitsstand

- Queue: `apps/nova/agents/city/_build/QUEUE.md`
- Build-Regeln: `apps/nova/agents/city/_build/RUNNER.md`
- Wissensschicht-ADR: `apps/nova/agents/city/_knowledge/ADR-001-knowledge-layer.md`
