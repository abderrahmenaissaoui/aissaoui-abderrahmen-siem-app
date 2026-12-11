# Mini SIEM — Architecture & Data Model

## Architecture Overview
- **Frontend (`frontend/`)**: Angular 22 standalone components with signals (`signal`, `computed`, `linkedSignal`), Angular Material UI, lazy-loaded routes, functional route guards (`authGuard`, `roleGuard`), and functional HTTP interceptors (`authInterceptor`, `errorInterceptor`).
- **Backend (`backend/`)**: Node.js + Express REST API organized into `routes/` (HTTP + `@openapi` JSDoc), `validators/`, `repositories/` (swappable in-memory store), `detection/` (one module per rule), `services/`, and `middleware/` (JWT auth & role checks).
- **Deployment**: Multi-stage Angular + Nginx container and Node.js backend container orchestrated by `docker-compose.yml`.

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
