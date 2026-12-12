# HANDOFF - read this first
Updated: 2026-12-12, Claude
Branch: none (the uploaded zip has no .git folder; user to create branch US21 and commit)
Last commit: unknown (no git history available)

## Current story
US-021 - Persistent database: done (backend verified, Docker config written but not run, see open questions).

## Task checklist
- [x] SQLite schema + seed (backend/src/db/database.js, seed.js)
- [x] alert / log repositories rewritten on SQLite, same function names
- [x] user repository; auth and users routes use it
- [x] tests/repository.test.js + tests/setup.js (14/14 tests pass)
- [x] Live check: create alert, status change, note, analysis, restart, data kept
- [x] Dockerfile (non-root, /data), docker-compose (volume siem-data, healthcheck), .env.example, .gitignore
- [x] DECISIONS 19-25, ARCHITECTURE schema, README, LEARNING-LOG

## Stories done
- US-000 to US-020 (see BACKLOG)
- US-021 - Persistent database (2026-12-12)

## Next story after the current one
Optional: US-022 - Polish (accessibility, dark theme, CSV export, responsive review)

## How to run
- Docker: docker compose up --build (http://localhost:4200, Swagger http://localhost:5000/swagger)
- Backend: cd backend, npm install, npm start (needs Node 22.13+)
- Reset data: docker compose down -v

## Problems / open questions
- docker compose was NOT run in the sandbox (no Docker there): run it once on your machine before submitting.
- Frontend not touched by US-021; run `npm run build` in frontend/ if you want to re-confirm.
