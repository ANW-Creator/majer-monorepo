# Auftraege — atomare Arbeitsaufträge (Work Orders)

Dein Modell ist richtig: **alles in Einzelteile, ein Auftrag pro Datei, einer nach dem anderen.** So bleibt der Kontext klein (kein Crash) und die Ergebnisse besser, weil jeder Auftrag ein vorab durchdachter Prompt ist statt "lies 173 Seiten und mach mal".

## So funktioniert die Orchestrierung
1. Master-Orchestrator (oder du) wählt den nächsten offenen Auftrag aus `INDEX.md`.
2. Auftrag-Datei sagt: welches Modell, welcher Kontext (nur die genannten Files!), was zu tun ist, wann fertig.
3. Ausführender Agent lädt NUR diese Files — nicht den ganzen Verlauf. → kleiner Kontext.
4. Ergebnis schreiben, Auftrag auf `status: fertig`, nächster.

## Modell-Tiering (sorting-hat)
- `haiku` — reine Mechanik (clone, download, scaffold, umbenennen).
- `sonnet` — Standard-Bau (Code, Configs, Notes).
- `fable` — Design, Urteile, Orchestrator-Logik, rechtlich Heikles.
- `codex` — lokal-schwere Jobs (Transkription, große Installs) im separaten Codex-Fenster → kostet kein Fable-Limit.

## Warum das auch das Flaggen reduziert
Die Sicherheits-Flags feuern wenn dual-use-Inhalt (Sybil-Airdrop, Auto-Trade, Massen-Wallets) IM Kontext liegt. Atomisieren heißt: dieser Inhalt liegt isoliert in EINER Auftragsdatei und wird nur geladen wenn genau dieser Auftrag dran ist. Der Rest der Arbeit trifft ihn nie. Siehe `_REVIEW/FLAGGING-POLICY.md`.

## Ordner
- `verein/ commercial/ trading/ infra/` — Aufträge je Säule.
- `_REVIEW/` — dual-use/heikle Aufträge. Laufen NICHT automatisch. Erst Heinrich + Recht.
- `_TEMPLATE.md` — Vorlage.
- `INDEX.md` — Liste aller Aufträge mit Status (Single Source).
