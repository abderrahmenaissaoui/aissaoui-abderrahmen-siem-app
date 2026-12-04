# HANDOFF - read this first
Updated: initial version, written by hand

## Done
- Repo structure created (frontend, backend, docs, rapport, presentation).
- frontend/: Angular 22 project, dashboard page at /dashboard with fake data.
- Models: alert.model.ts, log-entry.model.ts.

## In progress
- Nothing.

## Next step (exactly one)
- Create frontend/src/app/models/user.model.ts (id, username, role: 'analyst' | 'admin'; no password field).

## Then (backlog, in order)
1. Backend: Express API + Swagger, Alert CRUD.
2. Backend: LogEntry CRUD.
3. Frontend: services with HttpClient, alert pages, routing.
4. Custom pipe, custom validator, signals store.
5. Tests (one service, one component).
6. Login + guard + interceptor (bonus).
7. Dockerfiles, docker-compose, README with Swagger screenshot.

## How to run
- Frontend: cd frontend, npm install, npm start (http://localhost:4200)

## Problems / open questions
- None.