---
wo_id: WO-XXX
titel: <kurz>
pillar: verein | commercial | trading | infra
model: haiku | sonnet | fable | codex   # sorting-hat: billigstes das reicht. haiku=Mechanik, sonnet=Standard, fable=Design/Urteil, codex=lokal-schwer
hitl: auto | notify | approve
risk: none | dual-use   # dual-use → liegt in _REVIEW/, läuft NUR nach Heinrich+Recht
status: offen | in_arbeit | fertig | blockiert
quelle: <PDF-Abschnitt oder city/NN_*.md>
---

# WO-XXX: <Titel>

## Kontext (minimal — nur DAS lesen, nicht alles)
- <Datei 1 die der ausführende Agent öffnen soll>
- <Datei 2>
(Ziel: Agent braucht NICHT den ganzen Verlauf. Ein Auftrag = ein kleiner Kontext.)

## Auftrag
<Genau eine abgeschlossene Aufgabe, self-contained formuliert wie ein Prompt. So geschrieben dass ein kaltes Modell ohne Vorwissen es ausführen kann.>

## Schritte
1. ...
2. ...

## Fertig wenn (Definition of Done)
- <prüfbares Kriterium>

## Output
- <exakte Pfade die entstehen>

## Guardrails
- Kein echtes Geld/Publishing ohne HITL. Secrets nur aus .env.<pillar>. Bei Unsicherheit: status=blockiert + Grund, eskalieren.
