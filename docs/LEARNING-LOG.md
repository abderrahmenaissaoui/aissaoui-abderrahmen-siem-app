# LEARNING LOG (append only)
Written by the AI after each step, in simple language. One entry per Angular concept, with the files where it appears.
Each entry has: a definition, a real-life comparison, how it works here, the old-style equivalent, a common mistake and a likely exam question.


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
## Interface (Data Model) / interface (modèle de données) (course: lessons/01-template-syntax.md)
- Where: frontend/src/app/models/user.model.ts
- Also used in: frontend/src/app/models/alert.model.ts, frontend/src/app/models/log-entry.model.ts
- In one sentence: An interface is a plain TypeScript blueprint that describes the exact fields and types an object must have.
- Real-life comparison: Like a blank ID card form with boxes for "id", "username", and "role", before any person fills it out.
- How it works here: `IUser` says every user object has a number `id`, a text `username`, and a `role`, with no password stored in the frontend.
- Old-style equivalent: none (interfaces are standard TypeScript, same in Angular 16 and 22).
- Common mistake: Using `any` instead of a typed interface like `IUser` (or forgetting the `I` prefix required by the course).
- Exam question: Where do interfaces live and how are they named? -> In `<name>.model.ts`, starting with `I` (like `IProduct` or `IUser`).

## Union type / type d'union (not in the course)
- Where: frontend/src/app/models/user.model.ts
- Also used in: frontend/src/app/models/alert.model.ts, frontend/src/app/models/log-entry.model.ts
- In one sentence: A union type (`|`) restricts a value to one of a fixed list of allowed options.
- Real-life comparison: Like a multiple-choice box where you can only pick "analyst" or "admin", nothing else.
- How it works here: `UserRole = 'analyst' | 'admin'` stops TypeScript from accepting typos like `'admn'` in `IUser.role`.
- Old-style equivalent: none.
- Common mistake: Using plain `string` for a role, which lets typos slip through until runtime.
- Exam question: What does `'analyst' | 'admin'` do in TypeScript? -> It allows only those two exact text values for that property.


## Component / composant (course: structure.md section 2)
- Where: frontend/src/app/pages/dashboard/dashboard.component.ts
- In one sentence: A component is a reusable piece of the screen made of a TypeScript brain (`.ts`), an HTML face (`.html`), and its own CSS (`.css`).
- Real-life comparison: Like a LEGO brick on a web page: each brick has its own look and behavior, and you snap them together.
- How it works here: `DashboardComponent` is generated with `--type=component` and uses `@Component` to link its HTML template and CSS file.
- Old-style equivalent: In Angular 16, components had to be declared inside an `NgModule`; in Angular 22 (standalone), each component lists its own `imports`.
- Common mistake: Forgetting `--type=component` when generating (recent Angular omits `.component` in file names by default).
- Exam question: What are the 4 files created by `ng generate component`? -> `.component.ts`, `.component.html`, `.component.css`, and `.component.spec.ts`.

## Selector prefix / sélecteur (course: structure.md section 2)
- Where: frontend/angular.json, frontend/src/app/pages/dashboard/dashboard.component.ts
- In one sentence: The selector is the custom HTML tag name (like `<siem-dashboard>`) used to place a component in a template.
- Real-life comparison: Like a brand prefix on product codes so your company's tags never collide with another company's tags.
- How it works here: Setting `"prefix": "siem"` in `angular.json` makes new components start with `siem-` (such as `siem-dashboard`).
- Old-style equivalent: none (same `prefix` setting in `angular.json`).
- Common mistake: Using `"ng"` as a prefix, which is reserved for Angular itself.
- Exam question: Why should you never use `"ng"` as a component selector prefix? -> It is reserved for built-in Angular directives and components.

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


## Signals & computed() / signaux & signal calculé (course: lessons/02-signals-why.md, 03, 04)
- Where: frontend/src/app/services/alert.service.ts, frontend/src/app/pages/alerts/alerts.component.ts
- In one sentence: A `signal()` holds a reactive value that notifies Angular when it changes, and `computed()` calculates a read-only value from other signals.
- Real-life comparison: Like a box that rings a bell when you put a new number inside (`signal`), and a spreadsheet cell that updates its sum automatically (`computed`).
- How it works here: `AlertService` stores `alerts`, `loading`, and `error` in signals; `AlertsComponent` uses `computed()` for `filteredAlerts` whenever filters change.
- Old-style equivalent: Plain class properties + `ngOnChanges` or manual RxJS `BehaviorSubject` / `combineLatest`.
- Common mistake: Forgetting `()` when reading a signal, or trying to call `.set()` on a `computed()` signal.
- Exam question: Can you call `.set()` on a `computed()` signal? -> No, `computed()` is read-only.

## Two-way binding ([(ngModel)]) / liaison bidirectionnelle (course: lessons/03-signals-create-read-write.md)
- Where: frontend/src/app/pages/alerts/alerts.component.html
- In one sentence: `[(ngModel)]` connects an input or select to a signal so typing updates the signal and changing the signal updates the input.
- Real-life comparison: Like a two-way walkie-talkie between the screen input and the TypeScript variable.
- How it works here: `[(ngModel)]="searchText"` and `[(ngModel)]="severityFilter"` update the filter signals immediately (with `FormsModule` imported).
- Old-style equivalent: none (`[(ngModel)]` with `FormsModule` is the same, just bound to plain properties instead of signals).
- Common mistake: Writing `[(ngModel)]="searchText()"` with parentheses, or forgetting to import `FormsModule`.
- Exam question: Do you put `()` inside `[(ngModel)]="x"`? -> No, pass the signal itself without parentheses.

## Services & HttpClient / services & client HTTP (not in the course)
- Where: frontend/src/app/services/alert.service.ts, frontend/src/app/app.config.ts
- In one sentence: An `@Injectable` service centralizes API calls using Angular's `HttpClient` so components stay focused on the UI.
- Real-life comparison: Like a restaurant waiter who takes orders to the kitchen (backend) and brings food back to any table (component).
- How it works here: `app.config.ts` enables `provideHttpClient()`, and `AlertService` calls `/api/alerts` endpoints and updates its signals.
- Old-style equivalent: Importing `HttpClientModule` in `AppModule`.
- Common mistake: Calling `http.get()` without `.subscribe()` (HTTP requests are lazy and do not run until subscribed).
- Exam question: Where should `HttpClient` calls live in an Angular app? -> Inside an `@Injectable` service, not directly in components.

## Component communication (@Input & @Output) (not in the course)
- Where: frontend/src/app/components/alert-item/alert-item.component.ts, frontend/src/app/pages/alerts/alerts.component.html
- In one sentence: `@Input()` lets a parent pass data down into a child component, and `@Output()` lets a child send events up to the parent.
- Real-life comparison: Like passing a form to an assistant (`@Input`) and the assistant handing it back when they click "Done" (`@Output`).
- How it works here: `AlertsComponent` passes `[alert]="alert"` to `<siem-alert-item>`, which emits `(view)` and `(remove)` with the alert ID.
- Old-style equivalent: none (same in Angular 16 and 22).
- Common mistake: Mutating an `@Input()` object directly in the child instead of emitting an `@Output()` event.
- Exam question: Which decorator sends data from parent to child, and which sends events from child to parent? -> `@Input()` down, `@Output()` up.

## Custom Pipe / pipe personnalisé (not in the course)
- Where: frontend/src/app/pipes/severity-label-pipe.ts, frontend/src/app/components/alert-item/alert-item.component.html
- In one sentence: A `@Pipe` transforms a raw value into a cleaner display string inside an HTML template using `|`.
- Real-life comparison: Like a translator who turns `'critical'` into `'Critical'` before showing it on a badge.
- How it works here: `SeverityLabelPipe` implements `PipeTransform` and formats `alert.severity | severityLabel` inside the Material chip.
- Old-style equivalent: Same `@Pipe` class, declared in an `NgModule` instead of imported in a standalone component.
- Common mistake: Forgetting to add the pipe class to the standalone component's `imports` array.
- Exam question: What method must a custom pipe class implement? -> `transform(value, ...args)`.


## Route parameters (ActivatedRoute) / paramètres de route (not in the course)
- Where: frontend/src/app/pages/alert-detail/alert-detail.component.ts, frontend/src/app/app.routes.ts
- In one sentence: A route parameter like `:id` captures a variable part of the URL so one page component can load different records.
- Real-life comparison: Like a hotel room number on the door (`alerts/5` vs `alerts/12`): same room layout, different guest inside.
- How it works here: `app.routes.ts` defines `alerts/:id`, and `AlertDetailComponent` reads `this.route.snapshot.paramMap.get('id')`.
- Old-style equivalent: none (same `ActivatedRoute` in Angular 16 and 22).
- Common mistake: Forgetting `Number(...)` when the backend expects a numeric ID, or putting `alerts/:id` before `alerts/new`.
- Exam question: How do you read the `:id` parameter from the current URL in a component? -> Inject `ActivatedRoute` and read `paramMap.get('id')`.

## Reactive Forms & Validators / formulaires réactifs (not in the course)
- Where: frontend/src/app/pages/alert-detail/alert-detail.component.ts, frontend/src/app/pages/alert-detail/alert-detail.component.html
- Also used in: frontend/src/app/pages/alert-form/alert-form.component.ts, frontend/src/app/pages/alert-form/alert-form.component.html
- In one sentence: Reactive forms define form fields and validation rules in TypeScript (`FormBuilder`, `Validators`) and bind them to `<form [formGroup]="...">`.
- Real-life comparison: Like a paper form where each box already has rules printed on it ("required", "at least 3 letters") before you hand it in.
- How it works here: `noteForm` requires a `note` with `Validators.required` and `Validators.minLength(3)` and disables Submit while invalid.
- Old-style equivalent: Template-driven forms with `[(ngModel)]` and `required` HTML attributes.
- Common mistake: Forgetting to import `ReactiveFormsModule`, or forgetting `formControlName="..."` on the input.
- Exam question: Which module must a standalone component import to use `[formGroup]`? -> `ReactiveFormsModule`.

## Material Dialog (MatDialog) / boîte de dialogue (not in the course)
- Where: frontend/src/app/components/confirm-dialog/confirm-dialog.component.ts, frontend/src/app/pages/alert-detail/alert-detail.component.ts
- In one sentence: `MatDialog` opens a modal popup component (such as a delete confirmation) and returns the user's choice when closed.
- Real-life comparison: Like a "Are you sure?" pop-up before deleting a file on your computer.
- How it works here: `AlertDetailComponent` calls `dialog.open(ConfirmDialogComponent, { data })` and only deletes if `afterClosed()` emits `true`.
- Old-style equivalent: Browser `window.confirm()`, which cannot be styled to match Material.
- Common mistake: Forgetting to pass `MAT_DIALOG_DATA` and `MatDialogRef` mocks in the dialog component's unit test.
- Exam question: How do you pass data into a `MatDialog` component? -> Pass `{ data: ... }` to `dialog.open(...)` and inject `MAT_DIALOG_DATA`.


## Custom Validator (ValidatorFn) / validateur personnalisé (not in the course)
- Where: frontend/src/app/validators/custom-validators.ts, frontend/src/app/pages/alert-form/alert-form.component.ts
- In one sentence: A custom validator is a function that inspects a form control's value and returns `null` if valid or an error object if invalid.
- Real-life comparison: Like a security guard checking whether a badge matches the exact `0.0.0.0` IPv4 format before letting the form submit.
- How it works here: `ipAddressValidator()` tests `control.value` against an IPv4 regex and returns `{ ipAddress: true }` when invalid.
- Old-style equivalent: Custom directive implementing `NG_VALIDATORS`.
- Common mistake: Returning `{ ipAddress: true }` for empty values instead of letting `Validators.required` handle emptiness.
- Exam question: What does an Angular validator return when the input is valid? -> `null`.

## Material Snackbar (MatSnackBar) / notification toast (not in the course)
- Where: frontend/src/app/pages/alert-form/alert-form.component.ts
- In one sentence: `MatSnackBar` shows a brief pop-up message at the bottom of the screen to confirm an action.
- Real-life comparison: Like a short "Message sent" banner that disappears after 3 seconds.
- How it works here: After creating or updating an alert, `AlertFormComponent` calls `this.snackBar.open(...)` and navigates to `/alerts/:id`.
- Old-style equivalent: none (same `MatSnackBar` service).
- Common mistake: Forgetting a `duration` option, leaving the snackbar open until the user clicks Close.
- Exam question: How do you open a `MatSnackBar` in a standalone component? -> Inject `MatSnackBar` and call `.open(message, action, { duration })`.
## Unit test / test unitaire (course: structure.md section 2)
- Where: frontend/src/app/app.spec.ts, frontend/src/app/pages/dashboard/dashboard.component.spec.ts
- In one sentence: A unit test (`.spec.ts`) is automated code that checks whether a single component or method works as expected.
- Real-life comparison: Like a checklist inspector testing one car part at a time before assembling the whole car.
- How it works here: `app.spec.ts` checks that `App` is created and its `<h1>` shows `'Mini SIEM'`, while `dashboard.component.spec.ts` checks `DashboardComponent`.
- Old-style equivalent: none (same `.spec.ts` pattern).
- Common mistake: Leaving default generated tests expecting `'Hello, <app-name>'` after changing `app.html`.
- Exam question: What is the `.spec.ts` file created with a component? -> Its unit test file, used to test the component and its methods.


## Linked Signal (linkedSignal) / signal lié (course: lessons/04-signals-computed-linked.md)
- Where: frontend/src/app/pages/dashboard/dashboard.component.ts
- In one sentence: `linkedSignal()` creates a writable signal that automatically resets whenever its source signal changes.
- Real-life comparison: Like a scoreboard that lets you add points during a match, then resets to 0 when a new match starts.
- How it works here: `selectedSeverity` can be toggled by clicking a severity bar, and resets to `null` whenever `alertService.alerts` reloads.
- Old-style equivalent: Manually resetting a variable inside a subscription or `ngOnChanges`.
- Common mistake: Putting `()` on `source: this.alertService.alerts()` instead of passing the signal reference `this.alertService.alerts`.
- Exam question: What is the difference between `computed()` and `linkedSignal()`? -> `computed()` is read-only; `linkedSignal()` is writable and resets when its source changes.

## Route Guards (CanActivateFn) / gardes de route (not in the course)
- Where: frontend/src/app/guards/auth.guard.ts, frontend/src/app/guards/role.guard.ts, frontend/src/app/app.routes.ts
- In one sentence: A route guard is a function that decides whether a user is allowed to open a route or should be redirected elsewhere.
- Real-life comparison: Like a security badge reader at a door: no badge sends you to reception (`/login`), and analyst badges cannot open the admin room.
- How it works here: `authGuard` redirects anonymous users to `/login` with `returnUrl`, and `roleGuard('admin')` protects `/admin/users`.
- Old-style equivalent: Class-based guard implementing the `CanActivate` interface.
- Common mistake: Returning `false` instead of a `UrlTree` (`router.createUrlTree(['/login'])`), which leaves the user stuck on a blank screen.
- Exam question: What does `authGuard` return when a user is not logged in? -> A `UrlTree` redirecting to `/login`.

## HTTP Interceptors (HttpInterceptorFn) / intercepteurs HTTP (not in the course)
- Where: frontend/src/app/interceptors/auth.interceptor.ts, frontend/src/app/interceptors/error.interceptor.ts, frontend/src/app/app.config.ts
- In one sentence: An interceptor is a middleware function that inspects or modifies every outgoing HTTP request and incoming HTTP response in one place.
- Real-life comparison: Like a mailroom that stamps every outgoing letter with your badge (`Authorization: Bearer ...`) and flags any returned errors.
- How it works here: `authInterceptor` attaches the JWT to API requests, and `errorInterceptor` handles `401`, `403`, and `5xx`/network errors globally.
- Old-style equivalent: Class implementing `HttpInterceptor` registered with `HTTP_INTERCEPTORS` multi-provider.
- Common mistake: Forgetting `withInterceptors([...])` inside `provideHttpClient(...)` in `app.config.ts`.
- Exam question: Where are functional HTTP interceptors registered in standalone Angular? -> Inside `provideHttpClient(withInterceptors([...]))` in `app.config.ts`.

## Repository + SQL database / dépôt de données + base de données SQL (not in the course)
- Where: backend/src/db/database.js, backend/src/db/seed.js, backend/src/repositories/*.js
- In one sentence: A database stores data in a file that survives restarts, and a repository is the only module that talks to it.
- Real-life comparison: The database is a filing cabinet in a locked room; the repository is the clerk. Everyone asks the clerk, nobody opens the cabinet.
- How it works here: Routes call `alertRepository.findAll()` exactly as before. Inside, the repository now runs SQL (`SELECT`, `INSERT`...) on SQLite instead of editing a JavaScript array.
- Old-style equivalent: the in-memory array `let alerts = [...]` (data lost at every restart).
- Common mistake: Building SQL by gluing user text into a string. Use `?` placeholders so the input can never become a command.
- Exam question: Why did replacing the array by a database not change the routes? -> The routes only use the repository's functions; only the inside of the repository changed.

## Docker volume / volume Docker (not in the course)
- Where: docker-compose.yml, backend/Dockerfile
- In one sentence: A volume is a storage space managed by Docker that outlives the container.
- Real-life comparison: A USB stick plugged into a computer: you can replace the computer and keep the files.
- How it works here: The volume `siem-data` is mounted on `/data` in the backend container, where `siem.db` is saved.
- Old-style equivalent: none (without a volume, the data is deleted with the container).
- Common mistake: Running `docker compose down -v` and being surprised that the data is gone (`-v` deletes volumes).
- Exam question: Where is the data kept when the backend container is rebuilt? -> In the `siem-data` volume.

## Design tokens (CSS custom properties) / variables CSS (not in the course)
- Where: frontend/src/styles.css
- In one sentence: A token is a named value like `--brand` that every component reads, so one change updates the whole app.
- Real-life comparison: A paint colour code on a shop wall: repaint with the same code and everything matches.
- How it works here: `:root` defines the light colours, `:root[data-theme='dark']` redefines the same names. Angular Material reads the same names through `--mat-sys-*`.
- Old-style equivalent: repeating `#d9381e` in every CSS file.
- Common mistake: writing a colour directly in a component, then it ignores the dark theme.
- Exam question: How does the dark theme work without touching the components? -> The tokens change; the components only use the token names.

## Computed sort and grouping (signals) / tri et regroupement avec computed
- Where: frontend/src/app/pages/logs/logs.component.ts
- In one sentence: `computed()` recalculates a list automatically when the data or a filter changes.
- Real-life comparison: A spreadsheet formula that re-sorts when you edit a cell.
- How it works here: `filteredLogs` filters and sorts newest first; `days` groups the visible entries by day.
- Old-style equivalent: a method called from the template that re-sorts on every change detection.
- Common mistake: sorting `logs()` in place; `.sort()` changes the array, so copy it first (`[...list]`).
- Exam question: Why does the log list update when I choose "Oldest first"? -> `sort` is a signal read inside the `computed`.
