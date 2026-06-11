# WAT-SOP: dsgvo-main-router

**Workflow-Name:** DSGVO Main Router
**Version:** 1.0.0
**Layer:** W (Workflow — SOP für n8n)
**Stand:** 2026-05-09
**Zugehöriges JSON:** `infra/n8n/dsgvo-main-router.json`
**Zugehörige Logik-Definition:** `docs/nova/logic_gate_dsgvo.md`

---

## Zweck

Empfängt eingehende DSGVO-Anfragen (Art. 15, 17, 21) via Webhook, verifiziert die Identität der Person über Pocketbase, routet zum korrekten Verarbeitungszweig, loggt jede Aktion in `dsgvo_logs` (datensparsamkeit-konform), sendet rechtlich konforme Bestätigungen per E-Mail.

---

## Voraussetzungen (vor dem Import)

### 1. Netzwerk-Konfiguration (PFLICHT)

n8n und Pocketbase laufen in separaten Docker-Stacks. Sie müssen über ein gemeinsames Docker-Netzwerk kommunizieren können.

```bash
# Auf dem VPS: geteiltes Netzwerk erstellen (einmalig)
docker network create majer_shared

# In docker-compose.yml (verein-Stack): pocketbase-Service zum Netzwerk hinzufügen
# networks:
#   majer_shared:
#     external: true

# In docker-compose.yml (n8n-Stack): n8n-Service zum Netzwerk hinzufügen
# networks:
#   majer_shared:
#     external: true
```

Sobald beide Services im `majer_shared`-Netzwerk sind: n8n erreicht PB unter `http://pocketbase:8090` (interner Docker-Hostname).

### 2. n8n Environment-Variable setzen

In der n8n `docker-compose.yml` unter `environment` hinzufügen:
```
POCKETBASE_INTERNAL_URL=pocketbase:8090
```

### 3. n8n Credentials einrichten (nach Import, vor Aktivierung)

| Credential-Name | Typ | Wert |
|---|---|---|
| `PB Admin Token` | HTTP Header Auth | Header: `Authorization`, Value: PB-Admin-JWT (via PB Admin UI → Tokens) |
| `Hostinger SMTP` | SMTP | Host: mail.hostinger.com, Port: 465, TLS: true, User/Pass aus Hostinger Panel |
| `DSGVO Webhook Secret` | HTTP Header Auth | Header: `X-Webhook-Secret`, Value: gleicher Wert wie `N8N_WEBHOOK_SECRET` in .env |

### 4. Pocketbase Migrationen deployen

Vor der ersten Ausführung müssen folgende Collections existieren:
- `dsgvo_logs` (Migration: `packages/db/pb_migrations/1778371200_create_dsgvo_logs.json`)
- `vereinsmitglieder` mit Feldern `marketing_opt_out` + `is_deleted` (Migration: `1778371201_patch_vereinsmitglieder_dsgvo_fields.json`)

---

## Trigger

**Typ:** POST Webhook
**Pfad:** `/webhook/dsgvo-anfrage`
**URL im Browser:** `https://n8n.digitale-bildung-berlin.de/webhook/dsgvo-anfrage`
**Auth:** Header `X-Webhook-Secret` (muss mit n8n Credential übereinstimmen)

**Request Body (JSON):**
```json
{
  "article_type": "ART_15 | ART_17 | ART_21_WERBUNG",
  "person_email": "beispiel@email.de"
}
```

---

## Workflow-Schritte

### SCHRITT 1: Input normalisieren
- `article_type` validieren (nur ART_15, ART_17, ART_21_WERBUNG erlaubt)
- `person_email` normalisieren (lowercase, trim)
- `referenz_id` generieren: Format `DSGVO-YYYY-NNNNNN`
- `eingang_timestamp` und `frist_timestamp` (= +30 Tage) setzen

### SCHRITT 2: Identitätsverifikation via Pocketbase
- GET `/api/collections/vereinsmitglieder/records?filter=email='[person_email]'`
- Pocketbase gibt 0 oder 1 Records zurück

### SCHRITT 3: IF Person gefunden?

**FALSE-Pfad:**
- E-Mail senden: Identität erforderlich (mit Referenz-ID + Optionen)
- `dsgvo_logs` Eintrag: Status = `IDENTITAET_AUSSTEHEND`
- Webhook Response: 200 (verhindert Fehlerretries vom Frontend)

**TRUE-Pfad:** weiter zu SCHRITT 4

### SCHRITT 4: Person-ID Hash generieren
- SHA-256 des Pocketbase-`id`-Feldes
- Kein Klartext-Name, keine E-Mail im Log

### SCHRITT 5: Switch nach article_type

**ART_15 — Auskunft:**
1. GET vollständiger Vereinsmitglied-Datensatz
2. Auskunft-Text kompilieren (Kategorien, Zwecke, Fristen, Rechtsgrundlagen)
3. E-Mail senden: Adult-to-Adult Auskunft
4. `dsgvo_logs` POST: Status = `ABGESCHLOSSEN_BEARBEITET`

**ART_17 — Löschung:**
1. PATCH vereinsmitglieder: `is_deleted = true`
2. E-Mail senden: Löschbestätigung (mit HGB-Hinweis für Beitragsdaten)
3. `dsgvo_logs` POST: Status = `ABGESCHLOSSEN_TEILWEISE` (Beitragsdaten verbleiben per HGB)

**ART_21_WERBUNG — Widerspruch:**
1. PATCH vereinsmitglieder: `marketing_opt_out = true`
2. E-Mail senden: Widerspruchsbestätigung (KEIN Redirect zu anderer Kommunikation)
3. `dsgvo_logs` POST: Status = `ABGESCHLOSSEN_BEARBEITET`

### SCHRITT 6: Fehler-Handling (Error Trigger)
- Bei jedem Node-Fehler: E-Mail-Alert an `heinrichmajer2005@gmail.com`
- Enthält: Fehlermeldung, Node-Name, Workflow-Ausführungs-ID
- `dsgvo_logs` Eintrag bleibt auf `IN_BEARBEITUNG` (kein falsches Abschluss-Flag)

---

## Was dieser Workflow NICHT tut (v1 Scope)

- Kein IMAP-Eingang (folgt in v2)
- Keine automatische ATA-B-Prüfung (§ 257 HGB Fristen-Berechnung — folgt in v2)
- Keine Drittparteien-Benachrichtigung nach Art. 17 Abs. 2 (manuelle Aufgabe für v1)
- Kein Multi-Step-Bestätigungsflow für manuelle Schriftanfragen (folgt in v2)
