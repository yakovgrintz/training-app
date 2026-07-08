# ExecPlan — Tasks 00-03 Foundation

## Goal

Implement the repository foundation for tasks 00-03: monorepo bootstrap, shared domain models, Firebase boundaries, and a Hebrew RTL web auth shell.

## User story

As an athlete or coach, I need a protected Hebrew dashboard backed by shared typed domain logic and Firebase repositories, so future workout logging, plan editing, and analytics can build on stable boundaries.

## Current state

The repository already has a monorepo skeleton, strict base TypeScript config, initial package folders, partial core domain types, partial seed workouts, a Firebase path helper, and initial Firestore rules. There is no completed Next.js app shell, no repository implementations, no unit tests, and no dependency lockfile.

## Target behavior

- Root scripts typecheck, test, and lint every workspace package.
- `packages/core` exports complete domain types, seed data, and pure metric utilities.
- `packages/firebase` owns Firebase initialization, auth helpers, path builders, repository interfaces, and Firestore-backed repositories.
- `apps/web` provides a minimal authenticated Hebrew RTL dashboard shell with login and placeholder athlete/coach dashboards.
- Firestore rules enforce ownership, coach-link permissions, and immutable plan versions.

## Files to inspect

- `tasks/00-project-bootstrap.md`
- `tasks/01-core-domain-models.md`
- `tasks/02-firebase-foundation.md`
- `tasks/03-web-auth-shell.md`
- `docs/DATA_MODEL.md`
- `docs/FIRESTORE_SCHEMA.md`
- `docs/SECURITY_AUTH_PERMISSIONS.md`
- `docs/UI_DESIGN_BRIEF.md`
- `docs/TESTING_STRATEGY.md`

## Files to create/modify

- `docs/execplans/00-03-foundation.md`
- `apps/web/**`
- `apps/mobile/.gitignore`
- `apps/web/.gitignore`
- `packages/*/.gitignore`
- `packages/core/src/**`
- `packages/firebase/src/**`
- `firestore.rules`
- workspace package manifests as needed for scripts and dependencies

## Data model impact

Complete shared TypeScript models for users, permissions, exercise library, training plans, plan versions, planned workouts, cues, run metrics, workout logs, and surveys. Workout logs must include `planVersionId`.

## Security impact

Firebase access remains isolated to `packages/firebase` and app bootstrap. Firestore rules enforce signed-in access, athlete ownership, explicit active coach links, permission-specific read/write behavior, immutable plan versions, and protected raw logs.

## UI/UX impact

The web shell is Hebrew-first and RTL-first. It includes login, protected dashboard layout, sidebar navigation, and placeholder dashboard states only. It does not implement plan editing, full charts, mobile screens, or workout execution.

## Test plan

- `pnpm install`
- `pnpm typecheck`
- `pnpm test`
- `pnpm lint`
- Unit tests for core metrics and seed helpers.
- Unit tests for Firebase path builders and repository guards.
- Web auth hook smoke tests where practical.

## Step-by-step milestones

1. Finish bootstrap gaps and per-folder `.gitignore` files.
2. Complete core domain, seed data, metrics, and tests.
3. Implement Firebase initialization, auth wrapper, repositories, and rule hardening.
4. Implement Hebrew RTL Next.js auth shell.
5. Run checks, commit, and push the feature branch.

## Acceptance criteria

- Functional: web login and protected dashboard shell exist.
- Data: shared domain types cover tasks 00-03 entities and seed plan is importable.
- Security: rules include ownership, coach-link, raw-log, and edit-plan checks.
- UX: web shell uses Hebrew text and RTL layout.
- Test: relevant typecheck/test/lint commands are run or blockers are documented.

## Decision log

- Use branch `feature/tasks-00-03-foundation`.
- Use GitHub remote `https://github.com/yakovgrintz/training-app.git`.
- Use per-folder `.gitignore` files rather than a root `.gitignore`.
- Keep tasks 04+ out of scope.

## Progress log

- Started on `feature/tasks-00-03-foundation`.
- Completed bootstrap ignore files and workspace script adjustments.
- Completed core domain models, seed exercise library, seed plan version, metrics utilities, and unit tests.
- Completed Firebase app/auth setup, path builders, permission helpers, repository interfaces, Firestore repository implementations, and rule hardening.
- Completed Hebrew RTL web login and protected dashboard shell placeholders.
- Verified with `corepack pnpm typecheck`, `corepack pnpm test`, and `corepack pnpm lint`.
