# BACKLOG - Mini SIEM

How to use
- HANDOFF.md names the current story. One story = one branch (US<number>, for example US8), one GitHub Issue, one pull request.
- Stories are in work order. Do not start a story before the ones it depends on are done.
- Priority: M = must (graded), S = should, C = could (bonus or polish).
- Size: S = about one session, M = two or three, L = four or more. A session means one run of the AI before the quota stops it.

## Definition of Done (every story)
- Every acceptance criterion is met and can be demonstrated.
- Frontend: npm run build passes. Backend starts without errors. Existing tests pass.
- Backend changes are documented in Swagger: description, parameters, request body, response codes.
- No secrets in the repo. .env.example is updated when a variable is added.
- A learning-log entry exists for every course concept used.
- HANDOFF.md is updated and the story is closed.
- I can explain every file that was added or changed.

## Course lessons
Lessons available: docs/course/lessons/01 to 05 (template syntax, signals, routing).
"PENDING" means I have not given the lesson yet (services, HttpClient, component communication, pipes, routing parameters, reactive forms, guards, interceptors, testing). When a story needs a pending lesson, stop and ask me: I can send the transcript, or tell you to go ahead with general Angular knowledge marked "(not in the course)".

---

## Suggested batches (for batch mode)
| Batch | Stories | Theme |
|---|---|---|
| B1 | US-007 to US-010 | Frontend core: shell, alerts list, detail, form |
| B2 | US-011 to US-013 | Logs, analyzer, dashboard |
| B3 | US-014 to US-017 | Authentication, guards, interceptors |
| B4 | US-018 to US-020 | Tests, Docker, documentation |
US-021 and US-022 are optional and done on their own.

## Epic A - Foundation

### US-001 Course alignment and user model [M, S]
As a developer, I want the frontend to follow the course conventions, so that the code matches what is taught and graded.
Depends on: none. Course: structure.md sections 2 and 3.
Acceptance criteria:
- Interfaces renamed IAlert and ILogEntry, with the file names unchanged (alert.model.ts, log-entry.model.ts). IUser created in user.model.ts (id, username, role: 'analyst' | 'admin', no password).
- "prefix" in frontend/angular.json is "siem".
- The dashboard component is regenerated with --type=component (dashboard.component.ts) and still works at /dashboard.
- Stale generated spec files are fixed so npm test does not fail on the old Angular welcome text.
- npm run build passes.

## Epic B - Backend API (Node + Express, Swagger)

### US-002 Backend skeleton with Swagger [M, M]
As a developer, I want an API that starts and documents itself, so that the frontend can rely on it.
Depends on: US-001. Course: none (backend).
Acceptance criteria:
- backend/ has package.json and an Express app listening on port 5000 (PORT from the environment).
- CORS allows http://localhost:4200.
- GET /api/health returns { "status": "ok" }.
- Swagger UI is served at /swagger with a title, version and description.
- .env.example lists PORT. A short "how to run the backend" note is in the root README.
- The OpenAPI approach (swagger-jsdoc comments or an openapi file) and the validation approach are chosen and logged in DECISIONS.md.

### US-003 Alerts API [M, L]
As an analyst, I want to manage alerts through the API, so that incidents are recorded and tracked.
Depends on: US-002. Course: none (backend).
Acceptance criteria:
- An alert has: id, attackType ('Brute Force' | 'SQL Injection' | 'Suspicious Login'), severity ('low' | 'medium' | 'high' | 'critical'), status ('open' | 'investigating' | 'resolved'), ip, timestamp, description, notes (list of strings).
- GET /api/alerts supports the filters severity, status and q (text search on ip and description).
- GET, POST, PUT and DELETE work on /api/alerts and /api/alerts/:id.
- PATCH /api/alerts/:id/status only allows open to investigating to resolved. Any other change returns 400.
- POST /api/alerts/:id/notes adds a note.
- Validation returns clear 400 messages (allowed values, IPv4 format, required fields). A missing alert returns 404.
- At least 12 realistic seeded alerts.
- Data access sits behind a repository module, so a database can replace the in-memory store later.
- Every endpoint is in Swagger with description, parameters, body and response codes (200, 201, 204, 400, 404).

### US-004 Log entries API [M, M]
As an analyst, I want to record and import server log lines, so that attacks can be detected from them.
Depends on: US-002. Course: none (backend).
Acceptance criteria:
- A log entry has: id, timestamp, action ('LOGIN_SUCCESS' | 'LOGIN_FAILED' | 'REQUEST'), ip, username (optional), url (optional).
- Full CRUD on /api/logs and /api/logs/:id, with filters action and ip.
- Validation: LOGIN_SUCCESS and LOGIN_FAILED require username. REQUEST requires url.
- POST /api/logs/import accepts text lines like "2026-10-24 10:01:03 LOGIN_FAILED user=admin ip=45.12.8.9" and returns { imported, rejected: [lines with a reason] }.
- At least 30 seeded entries that include one brute-force pattern and one SQL injection pattern.
- All endpoints are in Swagger.

### US-005 Detection engine [M, L]
As an analyst, I want the system to analyze logs and raise alerts, so that I do not have to spot attacks by hand.
Depends on: US-003, US-004. Course: none (backend).
Acceptance criteria:
- POST /api/analysis/run analyzes all stored log entries and creates alerts.
- Rule 1, brute force: 5 or more LOGIN_FAILED from the same IP within 10 minutes gives severity high. If a LOGIN_SUCCESS from that IP follows, severity is critical.
- Rule 2, SQL injection: a request URL containing patterns such as ' OR 1=1, UNION SELECT, -- or ; DROP gives severity high.
- Rule 3, suspicious login: a LOGIN_SUCCESS outside 08:00 to 18:00 gives severity medium.
- No duplicate alert for the same IP, attack type and time window when the analysis runs twice.
- The response summarizes how many alerts each rule created.
- Each rule is a separate module. Rules are described in Swagger and in the README.
- Backend unit tests exist for the three rules (should).

### US-006 Statistics endpoint [S, S]
As an analyst, I want summary numbers, so that the dashboard loads quickly.
Depends on: US-003. Course: none (backend).
Acceptance criteria:
- GET /api/stats returns counts by severity and by status, the top 5 IP addresses by alert count, and the number of open alerts.
- Documented in Swagger.

## Epic C - Frontend core

### US-007 Application shell [M, M]
As a user, I want a professional layout with navigation, so that I can move around the app.
Depends on: US-001. Course: lessons/05-routing.md, lessons/01-template-syntax.md. Material is not in the course.
Acceptance criteria:
- Angular Material installed with one global theme.
- A layout with a toolbar and navigation links (Dashboard, Alerts, Logs, Analyzer). The active link is highlighted.
- Routes with lazy loading for feature areas, a redirect from the home URL to /dashboard, and a 404 page (the ** route, last).
- The API base URL is stored in one place.
- The layout is responsive (usable on a phone width).
- npm run build passes.

### US-008 Alerts list [M, L]
As an analyst, I want to browse and filter alerts, so that I can find what needs attention.
Depends on: US-003, US-007. Course: lessons/01, lessons/02 to 04 (signals). PENDING: services and HttpClient, component communication (@Input and @Output), custom pipes.
Acceptance criteria:
- Page /alerts loads alerts through an AlertService using HttpClient. The service keeps the data in signals.
- A reusable child component displays one alert: it receives the alert with @Input and emits view and delete events with @Output.
- Filters by severity, status and text update the list immediately (computed signals).
- A custom pipe formats something meaningful (for example severityLabel or timeAgo) and is used in the list.
- Severity is shown with colored Material chips.
- Loading, error and empty states are visible.
- Uses @for with track and @if.

### US-009 Alert detail and workflow [M, M]
As an analyst, I want to open an alert and move it through its workflow, so that incidents get resolved.
Depends on: US-008. Course: lessons/05-routing.md. PENDING: routing parameters and routerLink, reactive forms.
Acceptance criteria:
- Route /alerts/:id shows every field and the notes in order.
- Buttons move the status forward through the API. Invalid moves are not offered.
- A small reactive form adds a note (required, minimum length).
- A not-found state when the id does not exist, and a back link to the list.
- Delete asks for confirmation with a Material dialog.

### US-010 Alert form [M, M]
As an analyst, I want to create and edit alerts with validation, so that the data stays clean.
Depends on: US-009. Course: PENDING: reactive forms and validators.
Acceptance criteria:
- Routes /alerts/new and /alerts/:id/edit share one reactive form. Edit mode pre-fills the form.
- Required fields and a custom validator ipAddress (IPv4) in a shared validators file.
- Error messages under each field. Save is disabled while the form is invalid.
- On success: a snackbar message and navigation to the detail page. Server 400 errors are shown to the user.

### US-011 Log entries pages [M, M]
As an analyst, I want to view, add and delete log entries, so that I can feed the detection.
Depends on: US-004, US-007. Course: PENDING: reactive forms and validators.
Acceptance criteria:
- Page /logs lists entries with filters on action and IP.
- A form adds an entry. A custom cross-field validator requires username for login actions and url for REQUEST.
- Delete with confirmation.
- Uses a LogService with the same pattern as AlertService.

### US-012 Log analyzer page [M, M]
As an analyst, I want to paste logs and run the analysis, so that alerts appear automatically.
Depends on: US-005, US-011. Course: lessons/02 to 04 (signals).
Acceptance criteria:
- Page /analyzer has a text area for pasted log lines and an Import button (shows imported and rejected lines).
- A "Run analysis" button calls the API and shows how many alerts each rule created, with a link to the alerts list.
- The alerts list is refreshed after the analysis.

### US-013 Dashboard [M, M]
As a security lead, I want a summary screen, so that I see the situation at a glance.
Depends on: US-006, US-008. Course: lessons/03 and 04 (computed, linkedSignal).
Acceptance criteria:
- /dashboard shows total alerts, open alerts and critical alerts as cards.
- Alerts by severity (counts with simple bars) and the top 5 attacking IPs.
- The 5 most recent alerts with links to their detail pages.
- Values come from computed signals and update after an analysis run without a manual reload.

## Epic D - Security and roles

### US-014 Authentication API [S, M]
As an administrator, I want users to log in with roles, so that actions are controlled.
Depends on: US-003. Course: none (backend).
Acceptance criteria:
- Two seeded demo users (analyst, admin) with hashed passwords (bcrypt). Demo credentials are listed in the README.
- POST /api/auth/login returns a JWT. The signing secret comes from the environment (JWT_SECRET, placeholder in .env.example).
- GET /api/auth/me returns the current user. GET /api/users is admin only.
- Middleware checks the token and the role. DELETE on alerts and logs is admin only.
- Protection is controlled by AUTH_REQUIRED (false by default), so the frontend keeps working until login exists.
- Swagger documents bearer authentication.

### US-015 Login and session [S, M]
As a user, I want to log in, so that I can use the protected parts of the app.
Depends on: US-014, US-007. Course: signals (lessons 02 to 04). PENDING: reactive forms, services.
Acceptance criteria:
- /login has a reactive form with validation.
- An AuthService keeps the current user in a signal. isLoggedIn and role are computed signals.
- The token storage choice (sessionStorage or memory) and its trade-off are logged in DECISIONS.md.
- The toolbar shows the user, the role and a logout button. Delete buttons only appear for admins.

### US-016 Route guards [C, S]
As an administrator, I want pages protected, so that only the right people reach them.
Depends on: US-015. Course: PENDING: guards.
Acceptance criteria:
- authGuard sends anonymous users to /login and brings them back afterwards.
- roleGuard('admin') protects an /admin/users page that lists users.

### US-017 HTTP interceptors [C, S]
As a user, I want requests to carry my token and errors to be handled in one place.
Depends on: US-015. Course: PENDING: interceptors.
Acceptance criteria:
- An interceptor adds the bearer token to API requests.
- An error interceptor handles 401 (logout and redirect), 403 (message) and network or 5xx errors (message), replacing per-component error code.
- AUTH_REQUIRED is switched to true in the default setup and documented.

## Epic E - Quality and delivery

### US-018 Unit tests [M, M]
As a developer, I want automated tests, so that changes do not break the app.
Depends on: US-008, US-010. Course: PENDING: testing.
Acceptance criteria:
- A service test (AlertService with HttpTestingController: list, create, error).
- Component tests: the alert item renders its data and emits its event, and the alert form validates fields.
- A pipe test and a validator test.
- npm test passes with no leftover failing generated spec.

### US-019 Docker [M, M]
As the professor, I want to start everything with one command, so that I can run the project.
Depends on: US-017, US-018. Course: none (assignment section 4).
Acceptance criteria:
- frontend/Dockerfile (multi-stage: Node build, then Nginx with SPA routing), backend/Dockerfile, docker-compose.yml, .dockerignore files, complete .env.example.
- docker compose up --build from a fresh clone starts the app at http://localhost:4200 and Swagger at http://localhost:5000/swagger.
- No secret is committed.
- Start this story at least one week before the deadline.

### US-020 Documentation and defense [M, M]
As the professor, I want clear documentation, so that I can evaluate the work.
Depends on: US-019. Course: none.
Acceptance criteria:
- README: prerequisites, launch command, URLs, demo credentials, a Swagger UI screenshot, the AI tools used, and the external sources cited.
- docs/ has an architecture note and the data model.
- Report outline and slides outline, plus a short defense script (see DECISIONS.md and LEARNING-LOG.md).

## Epic F - Optional

### US-021 Persistent database [C, L]
Replace the in-memory repository with a database (SQLite, or PostgreSQL as a compose service). Keep every endpoint and test working. Log the choice in DECISIONS.md.

### US-022 Polish [C, M]
Accessibility check, dark theme toggle, export alerts to CSV, final responsive review.

