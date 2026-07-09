# ExecPlan — Tasks 04-07 Workouts, Mobile, and Cues

## Goal

Implement tasks 04-07: web workout plan editor, Expo Go mobile shell, strength logging, and pure cue scheduling/preview.

## User story

As an athlete or coach/מדא״גית, I need to view and manually edit training plans, log strength workouts against a specific plan version, and preview data-driven cues, so training data remains understandable and historical logs remain tied to the plan version used at workout time.

## Current state

Tasks 00-03 are implemented on `feature/tasks-00-03-foundation`. The repo has shared domain types, seed data, Firebase repositories, a Hebrew RTL web auth shell, and a minimal mobile placeholder. There is one local generated change in `apps/web/next-env.d.ts` that must not be committed.

## Target behavior

- Web has a protected Hebrew RTL plan editor at `/dashboard/plan-editor`.
- Plan saves create a new `PlanVersion`, update the active version, and write audit metadata using a Firestore batch where possible.
- Mobile is an Expo Go-compatible app with Hebrew RTL tabs and a foreground-only strength logging flow.
- Strength logs store `planVersionId` and target snapshots.
- Cue engine is a pure scheduling and preview engine only.

## Files to inspect

- `tasks/04-workout-plan-editor.md`
- `tasks/05-mobile-app-shell.md`
- `tasks/06-strength-logging.md`
- `tasks/07-cue-engine.md`
- `docs/WORKOUT_EDITOR.md`
- `docs/WORKOUT_ENGINE_AND_CUES.md`
- `docs/UI_DESIGN_BRIEF.md`
- `docs/TESTING_STRATEGY.md`

## Files to create/modify

- `packages/core/src/planVersion/*`
- `packages/core/src/logging/*`
- `packages/workout-engine/src/*`
- `packages/firebase/src/repositories/*`
- `apps/web/src/app/dashboard/plan-editor/*`
- `apps/web/src/features/planEditor/*`
- `apps/mobile/App.tsx`, `app.json`, and mobile feature folders
- `docs/HOW_TO_PLAY_SYSTEM.md`

Do not create native `ios/` or `android/` folders. Do not stage `apps/web/next-env.d.ts` or local env files.

## Data model impact

Add pure helpers for creating immutable plan versions and strength workout logs. Every new `PlanVersion` includes `createdByUserId`, `createdByRole`, `createdAt`, and `changeReasonHe`. Every strength `WorkoutLog` includes `planVersionId` plus exercise target snapshots.

## Security impact

Plan save UX gates edit controls by athlete ownership or active coach link with `editPlan`. Firebase repository save uses batch writes for version, active plan, and audit metadata. Firestore rules remain the source of truth for enforcement.

## UI/UX impact

All user-facing copy remains Hebrew in `*.copy.ts`. Web read-only users see disabled save controls and a Hebrew permission notice. Expo mobile screens are foreground-only and do not claim HealthKit, background audio, GPS, or locked-screen cue execution.

## Test plan

- Unit tests for core plan version and strength log builders.
- Unit tests for cue scheduling and preview output.
- Repository integration-style tests using mocked Firestore write batch behavior.
- Web hook tests for editor edits, read-only save gating, and change reason validation.
- Mobile hook tests for set add/remove, survey gating, and cue preview state.
- Run `corepack pnpm typecheck`, `corepack pnpm test`, and `corepack pnpm lint`.

## Step-by-step milestones

1. Core plan version and strength log helpers.
2. Cue scheduling and preview engine.
3. Firebase batch save and audit repository API.
4. Web plan editor route, hooks, components, styles, and tests.
5. Expo Go mobile shell and strength logging flow with tests.
6. Run/test documentation, verification, commit, and push.

## Acceptance criteria

- Functional: web editor and mobile shell/logging flows exist for tasks 04-07.
- Data: new versions/logs preserve metadata and plan-version references.
- Security: read-only permissions disable save and repository save uses batch semantics.
- UX: Hebrew RTL, copy constants, thin components, external styles.
- Test: unit and integration-style tests cover plan versions, logging, cues, permissions, and repository save behavior.

## Decision log

- Branch: `feature/tasks-04-07-workouts-mobile-cues`.
- Expo Go compatibility is required; no native folders in this branch.
- Cue engine is pure scheduling/preview only.
- HealthKit, background audio, GPS, and locked-screen cue execution are later native work.
- No automatic progression recommendations.

## Progress log

- Started branch `feature/tasks-04-07-workouts-mobile-cues`.
- Added core plan version and strength log helpers with unit tests.
- Expanded pure cue scheduling and preview helpers with unit tests.
- Added Firebase batch save API for plan versions with integration-style batch test.
- Added web plan editor route, helpers, hook, view, and tests.
- Added Expo Go-compatible mobile shell and strength logging flow.
- Updated run/test documentation for web, Expo mobile, and current limitations.
