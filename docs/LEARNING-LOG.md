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


## Routing & RouterOutlet / routage & point de sortie du routeur (course: lessons/05-routing.md)
- Where: frontend/src/app/app.routes.ts, frontend/src/app/app.html
- In one sentence: Routing maps URLs to components in `app.routes.ts`, and `<router-outlet />` is the slot where the active page appears.
- Real-life comparison: Like a hotel directory (`app.routes.ts`) that sends visitors to the right room, and a picture frame (`<router-outlet />`) that swaps the photo inside.
- How it works here: `''` redirects to `'dashboard'` (`pathMatch: 'full'`), feature URLs load their page, and `'**'` (last) catches unknown URLs for the 404 page.
- Old-style equivalent: Same `Routes` and `<router-outlet />`, except standalone apps use `provideRouter(routes)` instead of `RouterModule.forRoot(routes)`.
- Common mistake: Putting a leading slash in `path` (like `'/dashboard'`), forgetting `pathMatch: 'full'` on `''`, or not putting `'**'` last.
- Exam question: Why does `{ path: '', redirectTo: 'dashboard', pathMatch: 'full' }` need `pathMatch: 'full'`? -> Without it, `''` matches the start of every URL.

## Template control flow (@for, @if) / flux de contrôle (course: lessons/01-template-syntax.md)
- Where: frontend/src/app/app.html
- In one sentence: `@for` repeats an HTML block for each item in a list, and `@if` shows or hides a block based on a condition.
- Real-life comparison: Like a stamp that prints one menu row per dish (`@for`), or a curtain that only opens when a condition is true (`@if`).
- How it works here: `@for (link of navLinks; track link.path)` renders each navigation link in both the desktop toolbar and the mobile drawer.
- Old-style equivalent: `*ngFor="let link of navLinks"` and `*ngIf="condition"`.
- Common mistake: Forgetting `track` in `@for`, which Angular requires to identify each row efficiently.
- Exam question: What is the old-style directive equivalent of `@for` and `@if`? -> `*ngFor` and `*ngIf`.

## Lazy loading (loadComponent) / chargement paresseux (not in the course)
- Where: frontend/src/app/app.routes.ts
- In one sentence: `loadComponent` downloads a page's JavaScript only when the user actually visits that route.
- Real-life comparison: Like packing only your coat when you walk out, instead of carrying your whole closet everywhere.
- How it works here: Each route uses `loadComponent: () => import(...).then(m => m.Component)` so the initial bundle stays smaller.
- Old-style equivalent: `loadChildren` with an `NgModule`.
- Common mistake: Importing the component at the top of `app.routes.ts`, which cancels lazy loading.
- Exam question: Why use `loadComponent` instead of `component` in `app.routes.ts`? -> To split pages into separate chunks loaded on demand.

## routerLink & routerLinkActive (not in the course)
- Where: frontend/src/app/app.html, frontend/src/app/pages/not-found/not-found.component.html
- In one sentence: `routerLink` navigates between Angular pages without reloading the browser, and `routerLinkActive` adds a CSS class when that link's URL is active.
- Real-life comparison: Like an elevator button that lights up to show which floor you are currently on.
- How it works here: `[routerLink]="link.path"` switches pages smoothly, and `routerLinkActive="active-link"` highlights the current tab.
- Old-style equivalent: none (same in Angular 16 and 22).
- Common mistake: Using `href="/alerts"` instead of `routerLink="/alerts"`, which forces a full page reload.
- Exam question: What happens if you use `href` instead of `routerLink` in an Angular SPA? -> The browser reloads the entire app and loses in-memory state.

## Angular Material (not in the course)
- Where: frontend/src/styles.css, frontend/src/app/app.ts, frontend/src/app/app.html
- In one sentence: Angular Material is Google's official UI component library providing pre-built accessible toolbars, buttons, icons, and dialogs.
- Real-life comparison: Like buying pre-built kitchen cabinets instead of sawing every plank by hand.
- How it works here: `styles.css` loads one global theme (`azure-blue.css`), and `App` imports `MatToolbarModule`, `MatSidenavModule`, `MatButtonModule`, and `MatIconModule`.
- Old-style equivalent: Same Material modules, except imported in `NgModule` instead of standalone `imports`.
- Common mistake: Forgetting to import the Material module (e.g. `MatButtonModule`) in the standalone component's `imports` array.
- Exam question: Where do global Material themes go in an Angular project? -> In `src/styles.css` (or `angular.json` styles).
