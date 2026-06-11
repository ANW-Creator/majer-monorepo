# SELF_TASK — Jarvis Implementierung

**Wer schreibt das:** Claude (nach Analyse von Video 26 + eigener Codebase)
**Für wen:** Claude in jeder neuen Session die an Jarvis weiterarbeitet
**Zweck:** Vollständiger Aufgaben-Kontext ohne die Videos nochmal anzuschauen

---

## Was ich gebaut habe und warum

Jarvis ist implementiert unter `tools/jarvis/`. Die Architektur folgt exakt dem Muster aus Video 26 (Julian Ivanov, `XsceN-hEit4`), erweitert um den YT Strategy Agent als Trading-Tool.

**Kernunterschied zu dem was Julian gebaut hat:**
Julian: Browser-Steuerung + Screen-Reading + App-Launcher
Heinrich zusätzlich: `tools/strategies.py` → ruft `http://187.127.70.15:8001/strategies` auf und gibt Handelsregeln als strukturierten Text an Claude Haiku zurück.

---

## Offene Punkte (Stand: Grundstruktur)

1. **Obsidian-Pfad unbekannt** — `config.json` hat Placeholder. Heinrich muss `obsidian_vault_path` setzen. SETUP.md fragt danach.

2. **11 Labs Voice ID** — Default ist Felix Serenitas (`IFNqVBsJqFSJuMpDJlHL`). Kann in config überschrieben werden.

3. **Double-Clap Threshold** — `startup.py` nutzt `sounddevice`. Mac-Mikrofonzugriff muss einmal manuell genehmigt werden.

4. **Playwright auf Mac** — Nach `pip install playwright`: `playwright install chromium` einmalig ausführen. SETUP.md deckt das ab.

5. **Health Check Cron** — `scheduler.py` läuft als Teil von `server.py`. Keine separate systemd-Unit nötig auf Mac — server.py als LaunchAgent einrichten.

---

## Was als nächstes zu tun ist

**Wenn Heinrich Obsidian-Pfad nennt:**
→ `config.json.example` kopieren zu `config.json`, Pfad eintragen

**Wenn SETUP.md ausgeführt wird:**
→ Claude Code fragt Name, Stadt, Spotify-Link, Obsidian-Pfad, Apps
→ Schreibt `config.json` und `.env` (ohne Keys, nur Placeholders)

**Wenn Video-Editing gewünscht wird:**
→ `tools/video_edit.py` hinzufügen (VideoUS + Hyperframes)
→ Erst implementieren wenn VideoUS + Hyperframes lokal installiert

**Wenn Interactive Brokers Konto vorhanden:**
→ `tools/portfolio.py` hinzufügen (ib_insync)
→ Nur Paper-Trading-Account zunächst (Port 7497)

---

## Kritische Architektur-Entscheidungen

**Warum Haiku statt Sonnet/Opus?**
Latenz. Voice-Konversation braucht <2s Response. Haiku ist 3-5x schneller als Sonnet. Tool-Calls für Recherche kompensieren das Wissens-Delta.

**Warum conversation_history in-memory?**
Einfachheit. Jarvis hat keine Session-Persistenz über PC-Neustarts hinaus — das ist OK. Obsidian ist die Persistenzschicht für wichtige Infos.

**Warum DuckDuckGo statt Tavily/Serper?**
Kein API-Key nötig. DuckDuckGo HTML-Scraping via httpx funktioniert ohne Registrierung. Kann später durch Tavily ersetzt werden für bessere Qualität.

**Warum WebSpeech API (Chrome) statt Whisper lokal?**
Genau das Gleiche wie Julian entschieden hat: kostenlos, kein Install, gute Qualität auf modernem Chrome. Whisper lokal wäre besser für Offline-Use aber unnötige Komplexität.

---

## Health Check — Warum es Grundfundament ist

Ohne Health Check weiß Heinrich nicht:
- Ob der VPS-Agent läuft und aktuelle Daten liefert
- Ob eine Channel-Verarbeitung fehlgeschlagen ist
- Ob API-Keys abgelaufen sind

Health Check läuft:
- Beim Start von `server.py` (einmalig)
- Stündlich via `scheduler.py`
- Auf Befehl: `POST /health` gibt JSON zurück

Output: `logs/health.jsonl` — append-only, niemals löschen.

---

## Bekannte Risiken

1. **VPS-Ausfall** → Health Check erkennt es, Jarvis antwortet "Strategy agent nicht erreichbar" statt zu crashen
2. **11 Labs Credit-Erschöpfung** → Fallback: Jarvis antwortet nur als Text (kein Audio), zeigt Warning in Chrome UI
3. **Mikrofon-Block (macOS Permissions)** → startup.py zeigt erklärenden Fehler, nicht silent fail
4. **Token-Rotation YT Agent** → YT_AGENT_TOKEN in .env, Health Check validiert Token-Gültigkeit

