# Mini SIEM — Architecture & Data Model

## Architecture Overview
- **Frontend (`frontend/`)**: Angular 22 standalone components with signals (`signal`, `computed`, `linkedSignal`), Angular Material UI, lazy-loaded routes, functional route guards (`authGuard`, `roleGuard`), and functional HTTP interceptors (`authInterceptor`, `errorInterceptor`).
- **Backend (`backend/`)**: Node.js + Express REST API organized into `routes/` (HTTP + `@openapi` JSDoc), `validators/`, `repositories/` (SQLite database through `db/database.js`), `detection/` (one module per rule), `services/`, and `middleware/` (JWT auth & role checks).
- **Deployment**: Multi-stage Angular + Nginx container and Node.js backend container orchestrated by `docker-compose.yml`. The SQLite file is stored on the `siem-data` volume.

## Data Model

### `IAlert` (`frontend/src/app/models/alert.model.ts`)
| Field | Type | Notes |
|---|---|---|
| `id` | `number` | Unique identifier |
| `attackType` | `'Brute Force' \| 'SQL Injection' \| 'Suspicious Login'` | Rule category |
| `severity` | `'low' \| 'medium' \| 'high' \| 'critical'` | Risk level |
| `status` | `'open' \| 'investigating' \| 'resolved'` | Forward-only workflow |
| `ip` | `string` | Validated IPv4 address |
| `timestamp` | `string` | ISO-8601 timestamp |
| `description` | `string` | Incident summary |
| `notes` | `string[]` | Investigation notes |

### `ILogEntry` (`frontend/src/app/models/log-entry.model.ts`)
| Field | Type | Notes |
|---|---|---|
| `id` | `number` (optional on create) | Unique identifier |
| `timestamp` | `string` | ISO-8601 timestamp |
| `action` | `'LOGIN_SUCCESS' \| 'LOGIN_FAILED' \| 'REQUEST'` | Event type |
| `ip` | `string` | Validated IPv4 address |
| `username` | `string?` | Required for login actions |
| `url` | `string?` | Required for `REQUEST` |

### `IUser` (`frontend/src/app/models/user.model.ts`)
| Field | Type | Notes |
|---|---|---|
| `id` | `number` | Unique identifier |
| `username` | `string` | Account name |
| `role` | `'analyst' \| 'admin'` | Authorization role (no password stored in frontend) |

## Database (SQLite, US-021)
File: `/data/siem.db` in Docker (volume `siem-data`), `backend/data/siem.db` when run locally (`DB_PATH` overrides). Schema is created at startup by `backend/src/db/database.js`; demo data is inserted by `backend/src/db/seed.js` only when a table is empty.

| Table | Columns | Notes |
|---|---|---|
| `alerts` | `id` PK autoincrement, `attack_type`, `severity`, `status`, `ip`, `timestamp`, `description` | CHECK constraints on attack_type, severity, status |
| `alert_notes` | `id` PK, `alert_id` FK -> alerts(id) ON DELETE CASCADE, `note` | One alert has many notes |
| `logs` | `id` PK autoincrement, `timestamp`, `action`, `ip`, `username` NULL, `url` NULL | CHECK constraint on action |
| `users` | `id` PK, `username` UNIQUE, `role`, `password_hash` | Hash made with scrypt, never returned by the API |

The API JSON shape is unchanged (camelCase, `notes` as an array): the repositories convert rows to that shape.
