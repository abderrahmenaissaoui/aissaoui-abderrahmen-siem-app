# Presentation Slides Outline — Mini SIEM

1. **Title Slide**: Mini SIEM — Security Event & Alert Management App
2. **Problem & Goal**: Why centralize logs and automate attack detection
3. **Architecture**: Angular 22 + Express REST API + Swagger + Docker Compose
4. **Data Models & Workflow**: `IAlert`, `ILogEntry`, `IUser`, and `open -> investigating -> resolved`
5. **Detection Engine**: Brute Force, SQL Injection, Suspicious Login + deduplication
6. **Angular Concepts**: Signals (`signal`, `computed`, `linkedSignal`), `@if`/`@for`, Reactive Forms, Guards & Interceptors
7. **Live Demo**: Login → Log Import → Run Analysis → Dashboard → Alert Detail & Workflow
8. **Testing & Deployment**: `npm test` (frontend + backend) & `docker compose up --build`
9. **Q&A / Defense**: Key technical choices (`docs/DECISIONS.md`)
