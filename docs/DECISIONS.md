# DECISIONS (append only, newest at the bottom)

| # | Decision | Why |
|---|---|---|
| 1 | Rules live in one file, AGENTS.md | Read by both Antigravity and Copilot, so switching tool needs no rewrite |
| 2 | Project state lives in docs/HANDOFF.md, not in chat | Chat memory does not transfer between tools; files do |
| 3 | HANDOFF.md is updated after every step | The quota can end without warning |
| 4 | I commit, the AI never does | Real checkpoints, my own history, and I review everything |
| 5 | AI works in plan mode, one small step at a time | Saves quota and I understand each change (needed for the defense) |
| 6 | Backend: Node + Express + Swagger | Same language as Angular, simple to put in Docker |
| 7 | UI with Angular Material and a global theme | Official Angular library, consistent professional look without building everything from scratch |
| 8 | Course summaries and a learning log live in the repo (docs/course, docs/LEARNING-LOG.md) | The AI reads the course as its reference and documents each concept in simple words, so I can defend every part |
| 9 | Follow the course conventions: --type=component, I-prefix interfaces, prefix "siem" | The professor grades on the course, so the code matches what he taught |
| 10 | Templates use @if/@for, and the learning log also shows *ngIf/*ngFor | The assignment accepts both, and the exam may use the old syntax |
| 11 | Lesson summaries in docs/course/lessons, same format as the outline | Study material for me, and a reference for the AI |
| 12 | AI works in plan mode, one full user story at a time (supersedes #5) | Completes a meaningful feature/story per turn while still keeping checkpoints and explanations (2026-12-11) |
| 13 | Backend uses an in-memory JS array store + swagger-jsdoc at /swagger | Fast to set up and Dockerize without a separate database server for this mini SIEM (2026-12-11) |
| 12 | OpenAPI docs with `swagger-jsdoc` + `swagger-ui-express` (2026-12-10) | JSDoc `@openapi` comments sit right above each Express route, so docs stay in sync with the code |
| 13 | Request validation with plain JS helper functions in `src/validators/` (2026-12-10) | Clear 400 error messages with zero extra library magic, easy to read and explain in the defense |
| 14 | The AI creates story branches named US<number> and commits on them; I push, open pull requests and merge | Regular commits without effort, while I stay in control of what enters main (needed for the defense) |
| 15 | Batch mode: up to 4 stories per run, one approval, stacked branches | Much more progress per prompt; commits per task and the handoff keep it safe when the quota stops the run |
| 16 | Auth crypto with Node built-in `crypto` (`scryptSync` + HS256 JWT) (2026-12-12) | Works offline without extra `npm install` while still hashing passwords and signing standard JWTs |
| 17 | Store JWT and user in `sessionStorage` (2026-12-12) | Survives page refresh in the same tab and clears automatically when the tab closes (safer than `localStorage`, more convenient than memory-only) |
| 18 | Enable `AUTH_REQUIRED=true` by default (2026-12-12) | Secures `/api/users` and `DELETE` endpoints by default once login, guards, and interceptors are active |
| 19 | Database: SQLite through Node's built-in `node:sqlite` module, not PostgreSQL (2026-12-12) | No new npm package and no native build, so `npm ci` and the Docker build stay simple. SQLite is one file, so no extra compose service to start. It is synchronous like the old in-memory code, so routes, analyzer and stats did not change. PostgreSQL would need async rewrites and a third container |
| 20 | Data lives in a named Docker volume `siem-data` mounted on `/data` (DB_PATH=/data/siem.db) (2026-12-12) | Data survives `docker compose up/down` and rebuilds. `docker compose down -v` is the deliberate reset |
| 21 | Notes stored in their own table `alert_notes` (ON DELETE CASCADE), users in table `users` (2026-12-12) | An alert has many notes, so a second table is the normal relational design. Users moved to the database too, so nothing important stays in memory |
| 22 | Demo data inserted only when a table is empty (`src/db/seed.js`) (2026-12-12) | Restarting never duplicates or erases real data; a fresh volume still starts with the 12+ seeded alerts |
| 23 | SQL always uses `?` placeholders; CHECK constraints repeat the allowed values (2026-12-12) | User input never becomes SQL text (SQL injection protection, fitting for a security app), and the database refuses invalid values even if the API is bypassed |
| 24 | Backend container runs as the non-root `node` user, with a healthcheck; frontend waits for it (2026-12-12) | Least privilege, and the app only opens once the API answers `/api/health` |
| 25 | Tests use `DB_PATH=:memory:` through `tests/setup.js` (2026-12-12) | Tests never touch the real database file and stay fast |
| 26 | Visual identity "Night Watch": ink navy + warm paper, orange-pink-violet aurora, radar motif; light and dark themes (2026-12-12) | A security tool should feel alive, not like a default Material template. Material tokens (`--mat-sys-*`) are overridden in `styles.css`, so every Material component follows the palette |
| 27 | Fonts and icons are self-hosted through npm (@fontsource-variable/*, material-icons), no Google Fonts link (2026-12-12) | Works offline and in Docker, faster, no third-party request |
| 28 | Log stream sorted newest first by event time, then id (user request) (2026-12-12) | A log viewer must show the latest events first; a sort control allows oldest first |
| 29 | Build budgets raised: initial warning 600 kB, component style warning 7 kB (2026-12-12) | Self-hosted font CSS and the richer design pass the old limits by a few hundred bytes; the error limits (1 MB / 8 kB) are unchanged |
| 30 | Alert form uses radio "pills" for attack type, severity and status instead of dropdowns (2026-12-12) | Fewer clicks, every option visible; still reactive-form controls with the same validators. Native radio inputs keep keyboard and screen-reader support |
