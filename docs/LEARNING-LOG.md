@'
# LEARNING LOG (append only)
Written by the AI after each step, in simple language. One entry per Angular concept, with the files where it appears.
Each entry has: a definition, a real-life comparison, how it works here, the old-style equivalent, a common mistake and a likely exam question.
'@ | Set-Content docs\LEARNING-LOG.md -Encoding utf8


## Interface / interface (modèle de données) (course: lessons/01-template-syntax.md)
- Where: frontend/src/app/models/user.model.ts, frontend/src/app/models/alert.model.ts, frontend/src/app/models/log-entry.model.ts
- In one sentence: An interface is a blueprint that describes the exact fields and types an object must have.
- Real-life comparison: A blank ID card form showing which boxes (id, username, role) must be filled in.
- How it works here: `IUser`, `IAlert`, and `ILogEntry` define the shapes of users, alerts, and logs so TypeScript catches typos before the app runs.
- Old-style equivalent: none (TypeScript interfaces work the same way in older Angular versions).
- Common mistake: Using `any` instead of an interface, or forgetting the `I` prefix required by the course (`IAlert` instead of `Alert`).
- Exam question: Why do we put `IUser` in `user.model.ts` instead of inside the component? -> To separate data definitions from screen logic and reuse them everywhere.

## Component / composant (course: structure.md)
- Where: frontend/src/app/pages/dashboard/dashboard.component.ts, .html, .css, .spec.ts
- In one sentence: A component is a reusable piece of the screen made of a TypeScript class (brain) and an HTML template (face).
- Real-life comparison: A LEGO brick with its own shape (HTML/CSS) and label (`selector: 'siem-dashboard'`) that you snap into the page.
- How it works here: `ng generate component pages/dashboard --type=component` created the 4 files with the `siem` prefix from `angular.json`, and `@Component` links the `.ts`, `.html`, and `.css` files.
- Old-style equivalent: In Angular 16, components were declared inside an `@NgModule`; here it is standalone with its own `imports` array.
- Common mistake: Keeping the default `ng` or `app` prefix instead of setting `"prefix": "siem"` in `angular.json`.
- Exam question: What are the 4 files created by `ng generate component` and what is `.spec.ts` for? -> `.ts` (logic), `.html` (template), `.css` (styles), and `.spec.ts` (unit tests).

## Interpolation / interpolation (course: lessons/01-template-syntax.md)
- Where: frontend/src/app/pages/dashboard/dashboard.component.html
- In one sentence: Interpolation (`{{ ... }}`) displays a value from the TypeScript class as text inside the HTML template.
- Real-life comparison: A fill-in-the-blank letter where `{{ sampleAlert.attackType }}` gets replaced by `"Brute Force"` when printed.
- How it works here: `DashboardComponent` has public properties `sampleAlert` and `logLine`, and the HTML prints their fields with `{{ }}`.
- Old-style equivalent: none (`{{ }}` has been the same since early Angular).
- Common mistake: Trying to call `Math.round(...)` or heavy JavaScript inside `{{ }}`, which Angular forbids.
- Exam question: What happens if a component property is `private` and used in `{{ }}`? -> The template cannot read it, so keep template-bound properties public.

## Routing / routage (course: lessons/05-routing.md)
- Where: frontend/src/app/app.routes.ts
- In one sentence: Routing maps each browser URL path to the component that should appear on screen.
- Real-life comparison: A building directory sign that sends visitors at `/dashboard` to the `DashboardComponent` room.
- How it works here: `routes` sends `''` to `'dashboard'` (`pathMatch: 'full'`) and maps `'dashboard'` to `DashboardComponent`.
- Old-style equivalent: Older Angular apps used `RouterModule.forRoot(routes)` in `app-routing.module.ts` instead of `app.routes.ts`.
- Common mistake: Forgetting `pathMatch: 'full'` on an empty `''` redirect route.
- Exam question: Why is `pathMatch: 'full'` required on `{ path: '', redirectTo: 'dashboard', pathMatch: 'full' }`? -> Without it, `''` matches the start of every URL.


## REST API & Express / API REST & Express (not in the course)
- Where: backend/src/app.js, backend/src/server.js, backend/src/routes/alerts.routes.js
- In one sentence: Express is a Node.js web server that listens for HTTP requests (GET, POST, PUT, DELETE) and sends back JSON data.
- Real-life comparison: A restaurant waiter who takes orders (HTTP requests) from the frontend and brings back dishes (JSON responses).
- How it works here: `app.js` enables `cors()` and `express.json()`, then routes `/api/alerts` requests to CRUD handlers that read/modify `alerts.data.js`.
- Old-style equivalent: none.
- Common mistake: Forgetting `app.use(express.json())`, which leaves `req.body` undefined on `POST` and `PUT`.
- Exam question: What HTTP status codes do `POST` (created), missing resource, and invalid input return? -> `201`, `404`, and `400`.

## Swagger UI / OpenAPI (not in the course)
- Where: backend/src/swagger.js, backend/src/routes/alerts.routes.js
- In one sentence: Swagger UI reads OpenAPI comments in your code to build an interactive web page for testing every API route.
- Real-life comparison: An interactive restaurant menu where you can read each dish's ingredients and press "Try it out" to order it.
- How it works here: `swagger-jsdoc` scans `@swagger` comments in `routes/*.js`, and `swagger-ui-express` serves the docs at `/swagger`.
- Old-style equivalent: none.
- Common mistake: Writing `@swagger` comments with wrong indentation (YAML is strict about spaces) so routes do not appear.
- Exam question: Where is Swagger UI accessible in our backend? -> At `http://localhost:5000/swagger`.
