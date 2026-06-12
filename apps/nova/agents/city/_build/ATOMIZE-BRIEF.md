# ATOM — Manifeste in atomare Work-Orders zerlegen

Modell: sonnet-Subagent ODER Codex. Mechanisch + leichtes Urteil. Repo-Root `/Users/heinrich/dev/majer-monorepo`, Branch `feat/agent-city`.

## Auftrag
Für jedes File `apps/nova/agents/city/NN_*.md` (01–11; 00 Index + 12 Meta auslassen): zerlege das Agent-System in atomare Work-Orders nach Vorlage `Verein Digitale Bildung und Medienkompetenzen/60-Agent-City/Auftraege/_TEMPLATE.md`.

## Regeln
1. Pro Bau-Schritt EIN WO-File. Lieber mehr kleine als ein großes. Jedes self-contained (kaltes Modell muss es ohne Vorwissen ausführen können).
2. Ablage nach Säule: `Auftraege/<pillar>/WO-<sys><n>-<slug>.md` (z.B. `trading/WO-01a-common-py.md`). Säule aus dem Manifest-Header.
3. Feld `model`: Mechanik→haiku, Code/Config→sonnet, Design/Urteil→fable, lokal-schwer→codex.
4. Feld `risk`: Airdrop-Farm (`10_airdrop-farm.md`) = `dual-use` → Files nach `Auftraege/_REVIEW/`, `hitl: approve`, NICHT in normalen Flow. Alle anderen `none` (paper-first/Monitor = sauber framen).
5. Feld `context_needed`: nur die 1–2 Files die der Schritt wirklich braucht (das Manifest + ggf. ARCHITECTURE). Nie "lies alles".
6. Jedes neue WO in `Auftraege/INDEX.md` eintragen (Tabelle, Status offen).
7. Kein echtes Geld/Publishing/Wallet-Aktion ausführen — du SCHREIBST nur die Auftragsdateien, baust die Agenten NICHT.

## Reihenfolge
03 (Skills, viele schon lokal — nur referenzieren) → 06+07 (commercial) → 01,05,09,11 (trading sauber) → 08 (Paperclip-Firm) → 04 (Hermes) → 02 (Pine) → 10 (→_REVIEW). 

## Fertig wenn
- Jedes System 01–11 hat ≥1 WO-File, alle in INDEX.md, Airdrop in _REVIEW. Commit `codex: atomize manifests into work-orders`.

## Danach
Heinrich Bescheid geben. Bau der Bürger = separate WOs, kommt nach seiner finalen Freigabe.
