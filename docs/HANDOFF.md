# HANDOFF - read this first
Updated: 2026-12-11 (Antigravity)

## Done
- Repo structure created; workflow rules updated to full user story per turn.
- Story 0 completed: `IUser`, `IAlert`, `ILogEntry`, `"prefix": "siem"`, `DashboardComponent` (`--type=component`).
- Story 1 completed:
  - Created `backend/package.json`, `src/app.js`, `src/server.js`, `src/swagger.js`.
  - Created `src/data/alerts.data.js` and `src/routes/alerts.routes.js` (full CRUD + Swagger docs at `/swagger`).
  - Verified `/api/health` (200), `/swagger/` (200), and all Alert CRUD endpoints (200, 201, 204, 400, 404).

## In progress
- Nothing.

## Next step (exactly one)
- Story 2 — Backend: LogEntry CRUD (`backend/`): add in-memory store, full CRUD routes (`/api/logs`), and Swagger documentation matching `ILogEntry`.

## Then (backlog, in order)
2b. Frontend: install Angular Material and create the global theme.
3. Frontend: services with HttpClient, alert pages, routing.
4. Custom pipe, custom validator, signals store.
5. Tests (one service, one component).
6. Login + guard + interceptor (bonus).
7. Dockerfiles, docker-compose, README with Swagger screenshot.

## How to run
- Backend: `cd backend`, `npm start` (API: http://localhost:5000, Swagger: http://localhost:5000/swagger)
- Frontend: `cd frontend`, `npm install`, `npm start` (http://localhost:4200)

## Problems / open questions
- Old files `frontend/src/app/pages/dashboard/dashboard.{ts,html,css,spec.ts}` still exist (awaiting user permission to delete).
