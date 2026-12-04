---
name: dev-angular
description: Use when creating or editing Angular code in frontend/ (components, services, routes, forms, tests).
---
1. Standalone components only. Create them with: npx ng generate component <path> (from frontend/).
2. Control flow: @if and @for, never *ngIf or *ngFor.
3. Data and API calls go in services (inject() + HttpClient), never in components.
4. Shared state: signal() inside a service.
5. Types come from src/app/models. Never use any.
6. Forms: reactive forms with validators.
7. After a change run npm run build (from frontend/) and report the errors.
8. No CSS: plain HTML.