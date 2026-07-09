# ExecPlan — Tasks 08-10 HealthKit, Dashboards, and Sharing

## Goal

Implement tasks 08-10: Firebase Auth-based protected states, HealthKit-ready import architecture, dashboard metrics, and coach-athlete sharing permissions.

## User story

As an athlete or coach/מדא״גית, I need one Firebase identity across mobile and web, controlled coach permissions, factual dashboards, and a path to import Apple Health running workouts without exposing private health data incorrectly.

## Current state

Tasks 00-07 are implemented through `feature/tasks-04-07-workouts-mobile-cues`. Mobile is Expo Go-compatible. Web has Firebase Auth shell, plan editor, and dashboard placeholders. A generated `apps/web/next-env.d.ts` change exists locally and must not be staged.

## Target behavior

- Firebase Auth is the only identity system for mobile and web.
- Firestore stores app profiles, roles, coach-athlete links, permissions, and audit metadata.
- Dynamic per-athlete coach permissions remain in Firestore link documents, not Firebase custom claims.
- HealthKit import uses a platform-neutral provider and mock/test provider; native real-device support is documented for Expo Dev Client/native-capable builds without committing generated native folders.
- Dashboards show factual metrics only.
- Sharing UI allows invite/approve/revoke/edit permissions with audit metadata.

## Files to inspect

- `tasks/08-healthkit-import.md`
- `tasks/09-dashboards.md`
- `tasks/10-sharing-permissions.md`
- `docs/HEALTHKIT_AND_ANDROID.md`
- `docs/DASHBOARDS.md`
- `docs/SECURITY_AUTH_PERMISSIONS.md`
- `docs/DISTRIBUTION_STRATEGY.md`

## Files to create/modify

- `packages/core/src/health/*`
- `packages/core/src/dashboard/*`
- `packages/core/src/permissions/*`
- `packages/firebase/src/auth.ts`
- `packages/firebase/src/repositories/*`
- `apps/mobile/src/features/auth/*`
- `apps/mobile/src/features/healthImport/*`
- `apps/web/src/features/dashboard/*`
- `apps/web/src/features/sharing/*`
- `firestore.rules`
- `docs/HOW_TO_PLAY_SYSTEM.md`

Do not stage `apps/web/next-env.d.ts`, local env files, generated `ios/`, or generated `android/`.

## Data model impact

Imported run logs must include `planVersionId`, planned workout reference, run metrics, and survey. Coach-athlete links remain the dynamic permission source. Audit logs record sharing changes.

## Security impact

Firestore rules use `request.auth.uid` as identity and enforce permissions through Firestore coach-athlete link docs. Passwords/custom credentials are never stored in Firestore. Custom claims, if used later, are only for coarse global roles.

## UI/UX impact

Mobile and web get custom Hebrew RTL auth states for sign-in, sign-out, loading, unauthenticated, permission denied, and password reset. Dashboards and sharing UI use copy constants and factual language only.

## Test plan

- Unit tests for HealthProvider mock/import log builder, dashboard metrics, and permission helpers.
- Auth/permission tests for protected state, sign-out clearing state, password reset, denied states, revoked links, and coach permissions.
- Firebase rules/repository tests using emulators or mocked repositories only.
- Run `corepack pnpm typecheck`, `corepack pnpm test`, and `corepack pnpm lint`.

## Step-by-step milestones

1. Auth helpers and password reset support.
2. Health provider interfaces, mock provider, import log builder, and tests.
3. Dashboard metrics and sharing permission helpers.
4. Mobile/web auth states, dashboards, sharing UI, and mock HealthKit import UI.
5. Repository/rules hardening, tests, and docs.
6. Verification, forbidden-file check, commit, and push.

## Acceptance criteria

- Functional: Firebase Auth protects mobile and web; dashboards/sharing/import UI exist.
- Data: imported run logs include required plan/log metadata.
- Security: Firestore rules use `request.auth.uid` and link docs for permissions.
- UX: Hebrew RTL auth, denied, dashboard, sharing, missing-HR states.
- Test: unit/integration-style tests cover auth, HealthKit mock import, dashboards, and permissions.

## Decision log

- Sign-up is out of scope; users are manually created/seeded in Firebase Auth.
- Implement sign-in, sign-out, and password reset.
- No generated native folders are committed.
- Real HealthKit may require Expo Dev Client/native build; provider/mock architecture is implemented first.
- No automatic progression recommendations.

## Progress log

- Started branch `feature/tasks-08-10-health-dashboards-sharing`.
- Added Firebase Auth password reset support and Expo env config fallback.
- Added HealthProvider interface, mock/unsupported providers, imported run log builder, and tests.
- Added factual dashboard metric helpers, sharing permission helpers, and tests.
- Added Hebrew RTL web dashboard/sharing UI and mobile auth/import preview UI.
- Hardened coach-athlete link and audit Firestore rule checks.
- Verified `corepack pnpm typecheck`, `corepack pnpm test`, and `corepack pnpm lint`.
