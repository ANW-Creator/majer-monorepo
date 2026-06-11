# Video 27 — KI Portfolio Manager mit Interactive Brokers (Livestream)

**Video-ID:** gCZfO5bBDuc
**URL:** https://youtu.be/gCZfO5bBDuc
**Sprache:** en
**Kanal:** Englischer Quant-Creator (Livestream)

---

## Kernthese

Jarvis-Konzept auf Trading ausgeweitet: Ein LLM-gestützter Portfolio Manager der live Marktdaten von Interactive Brokers (TWS API) abfragt, analysiert und auf Sprachbefehle reagiert. Gebaut live von Null in einem Livestream mit Claude Code.

---

## Tech-Stack

| Komponente | Tool |
|---|---|
| Broker API | Interactive Brokers TWS (Trader Workstation) |
| Python Client | `ib_insync` oder `ibapi` |
| LLM | ChatGPT (OpenAI API) |
| Interface | Python Client → Chat-Loop |
| Daten | Live Portfolio-Positionen, P&L, Marktpreise |

---

## Architektur-Kernpunkte

1. **TWS läuft lokal**: IB Trader Workstation muss offen sein, Port 7497 (Paper) / 7496 (Live)
2. **Python verbindet sich via API**: `ib.connect('127.0.0.1', 7497, clientId=1)`
3. **Portfolio-Daten abrufbar**: Positionen, Unrealized P&L, Account Summary
4. **LLM analysiert**: Portfolio-Snapshot wird als Kontext an ChatGPT/Claude gegeben
5. **Sprachinteraktion**: User fragt "Wie ist mein Portfolio?" → LLM antwortet mit echten Daten

---

## Unterschied zu unserem YT Strategy Agent

| | YT Strategy Agent | IB Portfolio Manager |
|---|---|---|
| Datenquelle | YouTube-Transkripte | Broker-API (live) |
| Output | Handelsregeln + Signale | Aktuelle Positionen + P&L |
| Timing | Rolling 5-Video-Window | Echtzeit |
| Aktion | Passiv (nur lesen) | Kann Orders platzieren (gefährlich) |

---

## Relevanz für Heinrich / Aufgabenstellung an Claude (Self-Task)

Wenn Interactive Brokers Konto vorhanden und TWS installiert:

1. `tools/jarvis/tools/portfolio.py` implementieren: verbindet sich mit TWS
2. Tool `get_portfolio()` gibt zurück: Positionen, P&L, Cash-Balance
3. Jarvis kann dann beantworten: "Wie läuft heute mein Portfolio?"
4. **Sicherheitsregel**: Order-Placement NUR mit explizitem Bestätigungs-Dialog ("Bist du sicher, Sir?")
5. Paper-Trading-Account zum Testen verwenden (Port 7497)

**Voraussetzung**: Interactive Brokers Konto + TWS lokal installiert. Erst implementieren wenn vorhanden.

