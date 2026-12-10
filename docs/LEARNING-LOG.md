@'
# LEARNING LOG (append only)
Written by the AI after each step, in simple language. One entry per Angular concept, with the files where it appears.
Each entry has: a definition, a real-life comparison, how it works here, the old-style equivalent, a common mistake and a likely exam question.
'@ | Set-Content docs\LEARNING-LOG.md -Encoding utf8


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

## Unit test / test unitaire (course: structure.md section 2)
- Where: frontend/src/app/app.spec.ts, frontend/src/app/pages/dashboard/dashboard.component.spec.ts
- In one sentence: A unit test (`.spec.ts`) is automated code that checks whether a single component or method works as expected.
- Real-life comparison: Like a checklist inspector testing one car part at a time before assembling the whole car.
- How it works here: `app.spec.ts` checks that `App` is created and its `<h1>` shows `'Mini SIEM'`, while `dashboard.component.spec.ts` checks `DashboardComponent`.
- Old-style equivalent: none (same `.spec.ts` pattern).
- Common mistake: Leaving default generated tests expecting `'Hello, <app-name>'` after changing `app.html`.
- Exam question: What is the `.spec.ts` file created with a component? -> Its unit test file, used to test the component and its methods.
