# Mini SIEM

Web application to record suspicious security events, analyze server logs, and track security alerts until resolved.

## Prerequisites
- **Node.js 22.13+** and **npm** (for local development; the database uses Node's built-in `node:sqlite`)
- **Docker** and **Docker Compose** (for one-command startup)

## Quick Start (Docker)
```bash
docker compose up --build
```
- **Frontend**: `http://localhost:4200`
- **Backend API**: `http://localhost:5000/api/health`
- **Swagger UI**: `http://localhost:5000/swagger`

## Design and user experience
- **Identity "Night Watch":** ink-navy sidebar, warm paper background, orange-pink-violet accent, radar motif. Light and dark themes (toggle in the sidebar, remembered, follows the system by default).
- **Logs:** newest events first (sort can be reversed), grouped by day, a "NEW" badge on entries you just added, "Show more" paging.
- **Alerts:** status tabs with counts, search, severity filter, sort, delete confirmation, a progress stepper on the detail page and confirmation messages after each action.
- **Accessibility:** skip link, visible focus rings, labelled controls, `prefers-reduced-motion` respected, one page title per route.
- **Self-hosted fonts and icons** (npm packages): no request to Google, works offline and in Docker.

## Database (SQLite, persistent)
Alerts, log entries and users are stored in a SQLite file. With Docker it lives in the named volume `siem-data`, so your data survives `docker compose down` and rebuilds. Demo data is inserted only the first time (empty database).
- Reset to the demo data: `docker compose down -v` then `docker compose up --build` (`-v` deletes the volume).
- Local run: the file is `backend/data/siem.db` (git-ignored). Change it with `DB_PATH` in `.env`.

## Local Development (without Docker)
Copy `.env.example` to `.env` at the repository root (optional; defaults to `PORT=5000`, `AUTH_REQUIRED=true`, `DB_PATH=backend/data/siem.db`).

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
Interactive API documentation is available at `http://localhost:5000/swagger`.

![Swagger UI](docs/swagger-screenshot.png)

## Tests
- Backend unit tests (use an in-memory database, your data is untouched): `cd backend && npm test`
- Frontend unit tests: `cd frontend && npm test -- --watch=false`

## AI Tools & External Sources
- **AI tools used**: Antigravity (planning, code generation, test verification, learning log, and handoff tracking).
- **External sources**: Angular official documentation (`angular.dev`), Angular Material (`material.angular.dev`), Express (`expressjs.com`), Swagger / OpenAPI 3.0 (`swagger.io`).
