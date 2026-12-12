# HANDOFF - read this first
Updated: 2026-12-12, Claude (ALL STEPS FINISHED)
Branch: none (no .git in the zip). Create branch US22-ux-redesign before committing.

## State of the project
- US-021 (SQLite database + Docker volume) is DONE and verified. Backend: 14/14 tests pass.
- Current task (user request): (1) logs must show NEWEST FIRST, (2) full UX audit and fixes, (3) a unique, lively, elegant redesign ("Night Watch": ink navy + warm paper, orange->pink->violet aurora, radar motif, Bricolage Grotesque / Figtree / JetBrains Mono).
- Step 1 verified (see below). Next: step 3 = users page, not-found page, final polish (check every page in dark + mobile), LEARNING-LOG, README/screenshots, final zip.

## STEP 1 DONE (2026-12-12): build OK, 25/25 frontend tests pass, screenshots checked (light/dark/mobile)
- Logs page finished: newest first, sort select, day groups, collapsible Record form, NEW badge, show more, delete confirm + snackbar, new spec
- app.spec fixed; budgets adjusted; gauge/select visual fixes
- Screenshot tool: /tmp/shoot.py is NOT in the zip; recreate (python playwright, serve dist with SPA fallback on a port + backend with matching CORS_ORIGIN, use http://localhost not 127.0.0.1)

## STEP 2 DONE (2026-12-12): alert-detail (status stepper, notes list, snackbars), alert-form (radio pills), analyzer (2-step flow, terminal textarea, verdict + rule cards). Build OK, 25/25 tests, screenshots checked. Note: icon 'database' does not exist in this icon font, use 'storage'.

## Written earlier, now verified
- styles.css: full design system, light + dark tokens, shared classes (.page .page-head .panel .tag .state .banner .segmented .field-search .select-pill). Overrides --mat-sys-* tokens.
- New deps in package.json (fonts, self-hosted): @fontsource-variable/bricolage-grotesque, figtree, jetbrains-mono, material-icons. index.html no longer uses Google Fonts.
- public/favicon.svg, services/theme.service.ts, pipes/time-ago-pipe.ts (+ spec)
- app.ts/html/css: sidebar shell, mobile drawer, theme toggle, open-alerts badge, skip link
- app.routes.ts: title on every route
- pages/login, pages/dashboard (hero + threat gauge, KPIs, severity donut, top IPs, timeline, live event feed)
- pages/alerts + components/alert-item + components/confirm-dialog (delete now asks confirmation, newest-first sort, status tabs)

## STEP 3 DONE: users + 404 redesigned, mobile log row bug fixed, README + LEARNING-LOG + DECISIONS updated. Whole redesign is complete and verified (build OK, 25/25 frontend + 14/14 backend tests, screenshots light/dark/mobile).

## Remaining ideas (optional)
- Run `docker compose up --build` on a real machine (never run in sandbox).
- Add the /rapport and /presentation folders required by the professor.
- Add a README screenshot of the new UI.

## OLD TODO (all done, kept for history)
1. (DONE in step 1) LOGS PAGE: sort filteredLogs by timestamp DESC then id DESC (add a sort select: newest/oldest). Collapse the "Add log" form behind a button so it does not push the list down. Group rows by day, highlight just-added rows ("NEW" for ~6 s), snackbar after add, "Show more" paging (30 per page). Use shared classes from styles.css; keep logForm + cross-field validator (logs.component.spec uses logForm).
2. (DONE) Redesign with the same system: alert-detail (status stepper, notes timeline, snackbar after status/note, clear error banner), alert-form (severity as radio pills, labels via severityLabel pipe), analyzer (2-step flow, empty result = "No new threats", mono textarea, Clear button), users (avatar cards), not-found.
3. (DONE) Fix specs: app.spec.ts expects .brand-title but the rail only renders when logged in (set sessionStorage siem_token + siem_user before creating App). Check alert-item spec (buttons[0]=View, buttons[1]=Delete must stay). Run: npm test.
4. Build, then screenshot with Playwright (python3 playwright + /opt/pw-browsers chromium work in the sandbox): start backend (DB_PATH=/tmp/x.db PORT=5000 node src/server.js), serve frontend/dist/siem-app/browser with SPA fallback, check light + dark, desktop + mobile (390px). Fix visual bugs.
5. Rules from AGENTS.md: component CSS under 8 kB (budget error), no inline styles except dynamic [style.width.%]/[style.background], @if/@for, signals, update docs/DECISIONS.md (rows from 26), docs/LEARNING-LOG.md, README, HANDOFF.
6. Repackage the zip without node_modules, .angular, dist.

## Known risks
- Material token names (e.g. --mat-button-filled-container-shape) were verified to exist; visual result not yet seen.
- Dashboard uses [style.background] with conic-gradient strings; check Angular does not sanitize it away.
- docker compose was never run (no Docker in sandbox).
