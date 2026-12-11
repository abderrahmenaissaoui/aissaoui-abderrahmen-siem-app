# HANDOFF - read this first
<<<<<<< HEAD
Updated: 2026-12-11 (Antigravity)

## Done
- Repo structure created; workflow rules updated to full user story per turn.
- Story 0 completed: `IUser`, `IAlert`, `ILogEntry`, `"prefix": "siem"`, `DashboardComponent` (`--type=component`).
- Story 1 completed:
  - Created `backend/package.json`, `src/app.js`, `src/server.js`, `src/swagger.js`.
  - Created `src/data/alerts.data.js` and `src/routes/alerts.routes.js` (full CRUD + Swagger docs at `/swagger`).
  - Verified `/api/health` (200), `/swagger/` (200), and all Alert CRUD endpoints (200, 201, 204, 400, 404).
=======
Updated: 2026-12-11, Antigravity
Branch: US05 (create feature/US-006-statistics-endpoint before committing)
Last commit: 705620b Detection engine

## Current story
US-007 - Application shell (status: not started)
>>>>>>> us6

## Task checklist
- (empty: copy the tasks of the approved plan here and tick them as they are verified)

<<<<<<< HEAD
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
=======
## Stories done
- US-000 - Repo structure, Git, AI architecture, course summaries (by hand)
- US-001 - Course alignment and user model
- US-002 - Backend skeleton with Swagger
- US-003 - Alerts API
- US-004 - Log entries API
- US-005 - Detection engine
- US-006 - Statistics endpoint

## Next story after the current one
US-008 - Alerts list

## How to run
- Frontend: cd frontend, npm install, npm start (http://localhost:4200)
- Backend: cd backend, npm install, npm start (http://localhost:5000/swagger)

## Problems / open questions
- None
>>>>>>> us6
