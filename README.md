# Mini SIEM

Web application to record suspicious security events and track alerts until resolved.

## How to run the frontend

```bash
cd frontend
npm install
npm start
```

Open `http://localhost:4200`.

## How to run the backend

1. Copy `.env.example` to `.env` at the repository root (optional; defaults to `PORT=5000`).
2. Install dependencies and start the server:

```bash
cd backend
npm install
npm start
```

- Health check: `http://localhost:5000/api/health`
- Swagger UI: `http://localhost:5000/swagger`


## Detection rules (`POST /api/analysis/run`)

1. **Brute Force** (`brute-force.rule.js`): 5 or more `LOGIN_FAILED` entries from the same IP within 10 minutes create a `high` alert. If a `LOGIN_SUCCESS` from that IP follows, severity is `critical`.
2. **SQL Injection** (`sql-injection.rule.js`): Any `REQUEST` whose URL contains `' OR 1=1`, `UNION SELECT`, `--`, or `; DROP` creates a `high` alert.
3. **Suspicious Login** (`suspicious-login.rule.js`): Any `LOGIN_SUCCESS` outside `08:00`–`18:00` UTC creates a `medium` alert.
