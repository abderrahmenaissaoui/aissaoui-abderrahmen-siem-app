# Report Outline — Mini SIEM

1. **Introduction & Objectives**
   - Context: Security Information and Event Management (SIEM) fundamentals.
   - Project scope: log ingestion, automated rule-based detection, alert lifecycle tracking, and role-based access control.
2. **Architecture & Technology Stack**
   - Angular 22 (standalone components, signals, Angular Material, lazy routing).
   - Node.js + Express REST API + OpenAPI/Swagger documentation.
   - Docker & Docker Compose multi-container setup.
3. **Data Model & Backend Design**
   - Entities (`IAlert`, `ILogEntry`, `IUser`), repository pattern, validation, and workflow rules (`open -> investigating -> resolved`).
   - Detection engine: Brute Force, SQL Injection, Suspicious Login, and deduplication.
   - JWT authentication and role-based authorization (`analyst` vs `admin`).
4. **Frontend Implementation**
   - Application shell, reactive state with `signal()`, `computed()`, and `linkedSignal()`.
   - Reusable components (`@Input`/`@Output`), custom pipes, reactive forms, custom & cross-field validators, guards, and HTTP interceptors.
5. **Testing & Quality Assurance**
   - Backend unit tests (`node --test`) and frontend unit tests (Vitest + `HttpTestingController`).
6. **Conclusion & Future Work**
   - Persistent database (SQLite/PostgreSQL), dark theme toggle, CSV export.
