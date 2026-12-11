# Mini SIEM

Web application to record suspicious security events, analyze server logs, and track security alerts until resolved.

## Prerequisites
- **Node.js 22+** and **npm** (for local development)
- **Docker** and **Docker Compose** (for one-command startup)

## Quick Start (Docker)
```bash
docker compose up --build
```
- **Frontend**: `http://localhost:4200`
- **Backend API**: `http://localhost:5000/api/health`
- **Swagger UI**: `http://localhost:5000/swagger`

## Local Development (without Docker)
Copy `.env.example` to `.env` at the repository root (optional; defaults to `PORT=5000`, `AUTH_REQUIRED=true`).

**Backend**:
```bash
cd backend
npm install
npm start
```

**Frontend** (in a second terminal):
```bash
cd frontend
npm install
npm start
```

## Demo Credentials
| Username | Password | Role | Permissions |
|---|---|---|---|
| `admin` | `admin123` | `admin` | Full access (including deleting alerts/logs and viewing `/admin/users`) |
| `analyst` | `analyst123` | `analyst` | View, create, edit, analyze logs, and advance alert status |

## Detection Rules (`POST /api/analysis/run`)
1. **Brute Force** (`brute-force.rule.js`): 5 or more `LOGIN_FAILED` entries from the same IP within 10 minutes → `high` (upgraded to `critical` if `LOGIN_SUCCESS` follows).
2. **SQL Injection** (`sql-injection.rule.js`): `REQUEST` URL containing `' OR 1=1`, `UNION SELECT`, `--`, or `; DROP` → `high`.
3. **Suspicious Login** (`suspicious-login.rule.js`): `LOGIN_SUCCESS` outside `08:00`–`18:00` UTC → `medium`.

## Swagger UI
Interactive API documentation is available at `http://localhost:5000/swagger` (add a screenshot at `docs/swagger-screenshot.png` before final submission).

## Tests
- Backend unit tests: `cd backend && npm test`
- Frontend unit tests: `cd frontend && npm test -- --watch=false`

## AI Tools & External Sources
- **AI tools used**: Antigravity (planning, code generation, test verification, learning log, and handoff tracking).
- **External sources**: Angular official documentation (`angular.dev`), Angular Material (`material.angular.dev`), Express (`expressjs.com`), Swagger / OpenAPI 3.0 (`swagger.io`).
