# Codex Ticket List

Use one ticket at a time. Do not ask Codex to implement all tickets in one prompt.

## Ticket 00 — Project bootstrap

Prompt:

```text
Read AGENTS.md and tasks/00-project-bootstrap.md. Implement only task 00. Create the monorepo skeleton, package scripts, TypeScript config, and placeholder apps/packages. Do not implement Firebase or UI yet.
```

## Ticket 01 — Core domain models

```text
Read docs/DATA_MODEL.md and tasks/01-core-domain-models.md. Implement domain types, seed training plan, and pure metrics utilities in packages/core. Add tests. Do not touch mobile/web UI.
```

## Ticket 02 — Firebase schema and repositories

```text
Read docs/FIRESTORE_SCHEMA.md, docs/SECURITY_AUTH_PERMISSIONS.md, and tasks/02-firebase-foundation.md. Implement Firebase path builders, repository interfaces, and initial Firestore rules. Use emulator-friendly structure.
```

## Ticket 03 — Web auth shell

```text
Implement a Hebrew RTL Next.js dashboard shell with Firebase Auth. Add protected routes and placeholder athlete/coach dashboards. Follow component/hook/style file conventions.
```

## Ticket 04 — Web workout editor

```text
Implement the workout plan editor. Allow adding/editing workouts and exercises, saving a new plan version, and viewing version history. Do not mutate old versions.
```

## Ticket 05 — Mobile app shell

```text
Implement React Native Hebrew RTL app shell with login, Today screen, and navigation. Use hooks for logic and external style files.
```

## Ticket 06 — Strength logging

```text
Implement strength workout logging with set-level reps/duration/failure/RPE/notes and end-of-workout survey. Save logs via repositories.
```

## Ticket 07 — Cue engine

```text
Implement shared cue planning and a mobile UI for rest/circuit cues. Add tests for generated cue schedules.
```

## Ticket 08 — HealthKit import

```text
Create iOS HealthKit native module and JS wrapper for importing recent running workouts, including average/max heart rate when samples exist. Add missing-heart-rate state.
```

## Ticket 09 — Dashboards

```text
Implement athlete and coach dashboards with adherence, strength, running, heart-rate, RPE, pain, and test survey metrics.
```

## Ticket 10 — Sharing permissions

```text
Implement coach-athlete linking, permissions UI, and Firestore rule hardening.
```
