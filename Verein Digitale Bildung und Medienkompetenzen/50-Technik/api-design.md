# MAJER Digitale Bildung e.V. — API Design

**Version:** 1.0.0 | **Datum:** 2026-06-06 | **Status:** Entwurf

---

## 1. Architektur-Übersicht

Die API besteht aus zwei Schichten:

### Schicht A: PocketBase Native API
Direktzugriff des Frontends auf PocketBase für einfache CRUD-Operationen.
- URL (Production): `https://pb.verein.digitale-bildung.de` (via Traefik, separates Routing)
- Auth: PocketBase JWT (Bearer Token)
- Scope: vereinsmitglieder, veranstaltungen, lernpfade, beitragsarten

**Sicherheitsregel §6:** PocketBase Collection Rules müssen `is_deleted = false` in allen `listRule` forcieren. `marketing_opt_out` darf per `updateRule` nur vom Admin auf `true` gesetzt werden.

### Schicht B: Next.js API Routes (`/api/v1/`)
Für komplexe Business-Logik, KI-Operationen und externe Webhooks.
- URL: `https://verein.digitale-bildung.de/api/v1/`
- Auth: PocketBase JWT, validiert via `Authorization: Bearer <token>`
- Scope: Content-Generierung, Mitgliedsantragsverarbeitung, Agenten-Orchestrierung, Webhooks

---

## 2. Versioning

**Strategie:** URI-basiert (`/api/v1/`)

Begründung: Einfachste Integration für den internen Dashboard-Client (keine Header-Logik nötig). Bei Breaking Changes → `/api/v2/`. Sunset-Policy: alte Versionen laufen 6 Monate nach Major-Release aus.

**Migration bestehender Routen:**

| Alt | Neu | Breaking? |
|-----|-----|-----------|
| `GET /api/tasks` | `GET /api/v1/tasks` | Nein — beide aktiv bis Dashboard migriert |
| `POST /api/tasks` | `POST /api/v1/tasks` | Nein |
| `GET /api/content` | `GET /api/v1/content` | Nein |
| `POST /api/content` | `POST /api/v1/content` | Nein |
| `GET /api/agents` | `GET /api/v1/agents` | Nein |
| `GET /api/context` | `GET /api/v1/context` | Nein |

Übergangsplan: Alte Routen rufen intern die neuen auf (Re-Export). Entfernt nach vollständiger Dashboard-Migration auf `/api/v1/`.

---

## 3. Authentication

**Schema:** PocketBase JWT als Bearer Token

```
Authorization: Bearer <pb_auth_token>
```

**Session-Cookie (httpOnly):** Der Login-Endpunkt setzt zusätzlich einen httpOnly-Cookie:
```
Set-Cookie: pb_auth=<token>; HttpOnly; Secure; SameSite=Strict; Path=/
```

Damit funktioniert sowohl Browser-Auth (Cookie) als auch API-Client-Auth (Bearer). Der Cookie-Weg ist für das interne Dashboard (SSR). Der Bearer-Weg ist für n8n-Webhooks und externe Clients.

**Rollen (PocketBase-seitig definiert):**
- `vorstand` — Vollzugriff
- `mitglied` — Lesezugriff auf eigene Daten
- `agent` — Webhook-Schreiben (via WEBHOOK_SECRET, kein PB JWT)

**Webhook-Auth:**
```
X-Webhook-Secret: <WEBHOOK_SECRET>
```
`WEBHOOK_SECRET` liegt nur in `.env` — niemals in Logs oder Responses.

---

## 4. Fehlerformat

Alle Fehler folgen diesem Schema:

```json
{
  "error": {
    "code": "MITGLIED_NOT_FOUND",
    "message": "Kein Vereinsmitglied mit dieser ID gefunden.",
    "status": 404,
    "timestamp": "2026-06-06T12:00:00Z"
  }
}
```

**Error-Code-Katalog:**

| Code | HTTP | Bedeutung |
|------|------|-----------|
| `UNAUTHORIZED` | 401 | Kein oder ungültiges Auth-Token |
| `FORBIDDEN` | 403 | Token gültig, Berechtigung fehlt |
| `NOT_FOUND` | 404 | Ressource existiert nicht (oder is_deleted=true) |
| `CONFLICT` | 409 | E-Mail bereits in Bearbeitung |
| `VALIDATION_ERROR` | 400 | Pflichtfelder fehlen oder Format falsch |
| `DSGVO_VIOLATION` | 403 | Versuch, marketing_opt_out auf false zu setzen |
| `MITGLIED_NOT_FOUND` | 404 | Vereinsmitglied nicht gefunden |
| `ANTRAG_NOT_FOUND` | 404 | Mitgliedsantrag nicht gefunden |
| `TASK_NOT_FOUND` | 404 | Task nicht gefunden |
| `CONTENT_NOT_FOUND` | 404 | Content-Item nicht gefunden |
| `AGENT_NOT_FOUND` | 404 | Agent nicht gefunden |
| `INVALID_STATUS_TRANSITION` | 400 | Ungültiger Statuswechsel |
| `PB_UNAVAILABLE` | 503 | PocketBase nicht erreichbar |
| `ANTHROPIC_ERROR` | 502 | Claude API Fehler |

---

## 5. Pagination

**Admin-Listen (Tasks, Mitglieder, Anträge):** Page-basiert — passt zu PocketBase native Pagination.

```
GET /api/v1/mitglieder?page=1&perPage=20
```

Response:
```json
{
  "items": [...],
  "meta": {
    "page": 1,
    "perPage": 20,
    "totalItems": 47,
    "totalPages": 3
  }
}
```

Maximales `perPage`: 100 (verhindert Memory-Burst bei großen Collections).

---

## 6. DSGVO-Constraints in der API

Diese Regeln gelten auf Schicht B (Next.js) zusätzlich zu den PocketBase Collection Rules:

1. **Soft Delete:** `DELETE /api/v1/mitglieder/{id}` setzt `is_deleted=true` + erstellt Audit-Log-Eintrag. Physische Löschung nach § 257 HGB (10 Jahre für Beitragsdaten) ist ein separater Batch-Job.

2. **marketing_opt_out:** Kann per API nur auf `true` gesetzt werden. Versuch auf `false` → HTTP 403, Code `DSGVO_VIOLATION`.

3. **PII in Logs:** Next.js API-Handler dürfen keine E-Mail-Adressen, Namen oder IDs im Klartext loggen. Ausnahme: Audit-Log (verschlüsselt in `dsgvo_logs` Collection).

4. **Mitgliedsantrag-Doppelprüfung:** Bei `POST /api/v1/mitgliedsantraege` wird geprüft, ob die E-Mail bereits einen offenen Antrag hat → HTTP 409.

5. **Datenschutz-Consent:** `datenschutz_zugestimmt: true` ist Pflichtfeld beim Antrag (Art. 6 Abs. 1 lit. a DSGVO). Ohne dieses Feld → HTTP 400.

---

## 7. Rate Limiting

Schicht: Traefik Middleware (nicht Next.js).

| Endpunkt-Gruppe | Limit | Zeitfenster |
|-----------------|-------|-------------|
| `POST /api/v1/mitgliedsantraege` | 5 Requests | 15 Minuten pro IP |
| `POST /api/v1/auth/login` | 10 Requests | 5 Minuten pro IP |
| `POST /api/v1/content` | 20 Requests | 1 Stunde pro Token |
| Alle anderen | 200 Requests | 1 Minute pro Token |

Antwort bei Überschreitung:
```
HTTP 429 Too Many Requests
Retry-After: 60
```

---

## 8. Cache-Control

| Endpunkt | Cache-Strategie |
|----------|-----------------|
| `GET /api/v1/health` | `no-store` |
| `GET /api/v1/agents` | `private, max-age=30` (Heartbeat-Daten) |
| `GET /api/v1/tasks` | `private, no-cache` |
| `GET /api/v1/context?file=...` | `private, max-age=300` |
| Alle POST/PATCH/DELETE | `no-store` |

---

## 9. Webhook-Design (n8n → Next.js)

n8n löst Events aus (z.B. nach Beitragspflegung) und sendet sie an:
```
POST /api/v1/webhooks/n8n/{event}
X-Webhook-Secret: <WEBHOOK_SECRET>
```

Gültige Events:
- `mitglied-erstellt` — Nach automatischer Mitgliedserstellung
- `antrag-eingereicht` — Benachrichtigung des Vorstands
- `beitrag-faellig` — Beitragsmahnungs-Trigger
- `dsgvo-anfrage` — Eingang einer DSGVO-Anfrage (Art. 15/17/21)

Der Next.js-Handler validiert das Secret, verarbeitet das Event, antwortet sofort mit HTTP 200. Langläufige Aktionen werden asynchron ausgeführt.

---

## 10. Vollständige API-Spezifikation

Siehe: `docs/openapi.yaml` (OpenAPI 3.1.0)
