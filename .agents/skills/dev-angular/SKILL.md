---
name: dev-angular
description: Use when creating or editing Angular code in frontend/ (components, services, routes, forms, tests).
---
1. Generate with: npx ng generate component <path> --type=component (services: --type=service), from frontend/. If the flag is rejected, stop and tell me.
2. Standalone components only. Selector prefix is siem.
3. Control flow: @if and @for (with track). Never write *ngIf or *ngFor in code. The old form only appears in the learning log.
4. Data and API calls go in services, never in components. Follow the course lesson on services when it exists.
5. Shared state: signal() in a service, computed() for derived values, linkedSignal() for values that reset.
6. Types come from src/app/models. Interfaces start with I. Never use any.
7. Forms: reactive forms with validators.
8. After a change run npm run build (from frontend/) and report the errors.
9. Styling: Angular Material components, styles in the component's own .css file, no inline styles.