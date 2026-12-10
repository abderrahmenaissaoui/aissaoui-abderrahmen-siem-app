# HANDOFF - read this first
Updated: initial version, written by hand

## Done
- Repo structure created (frontend, backend, docs, rapport, presentation).
- frontend/: Angular 22 project, dashboard page at /dashboard with fake data.
- Models: alert.model.ts, log-entry.model.ts.

## In progress
- Nothing.

## Next step (exactly one)
- Create frontend/src/app/models/user.model.ts with the interface IUser (id, username, role: 'analyst' | 'admin'; no password). Course rule: interfaces start with I (docs/course/structure.md, section 3).

## Then (backlog, in order)
0a. Rename Alert to IAlert and LogEntry to ILogEntry (course naming), and update the dashboard page.
0b. In frontend/angular.json set "prefix" to "siem".
0c. Regenerate the dashboard component with --type=component so files end in .component.ts.
1. Backend: Express API + Swagger, Alert CRUD.
2. Backend: LogEntry CRUD.
2b. Frontend: install Angular Material and create the global theme.
3. Frontend: services with HttpClient, alert pages, routing.
4. Custom pipe, custom validator, signals store.
5. Tests (one service, one component).
6. Login + guard + interceptor (bonus).
7. Dockerfiles, docker-compose, README with Swagger screenshot.

## How to run
- Frontend: cd frontend, npm install, npm start (http://localhost:4200)

## Problems / open questions
- None.