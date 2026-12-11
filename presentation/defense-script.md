# Defense Script (3–5 minutes)

- **Intro**: "Mini SIEM is a full-stack web application built with Angular 22 and Node.js/Express to collect server logs, detect common attacks automatically, and track alerts until resolved."
- **Architecture**: "The frontend uses standalone components, Angular Material, and signals for reactive state. The backend exposes a documented REST API at `/swagger` with a repository layer so storage can easily move to a database later."
- **Key Technical Choices**:
  - "We chose `signal()`, `computed()`, and `linkedSignal()` so the Dashboard and Alerts list update automatically after running log analysis without a manual reload."
  - "We stored the JWT in `sessionStorage` so refreshing the page keeps the session, while closing the tab clears it."
  - "Every critical piece is unit-tested: detection rules and stats on the backend, and services, components, pipes, and validators on the frontend."
- **Demo Flow**: "Log in as `admin`, import raw log lines in `/analyzer`, run analysis, inspect the updated `/dashboard`, and advance an alert from `open` to `investigating` to `resolved`."
