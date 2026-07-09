# How To Play The System

This document explains how to run the current local build. It covers tasks 00-10.

## Current Scope

Implemented:

- Monorepo workspace with strict TypeScript.
- Shared core domain models, seed training data, and metric utilities.
- Firebase client boundary, auth wrapper, Firestore path builders, and repositories.
- Firestore rules draft for ownership and coach-link permissions.
- Hebrew RTL web login screen, dashboard placeholders, and plan editor.
- Expo Go-compatible mobile shell.
- Foreground strength logging flow.
- Pure cue scheduling and preview.
- Firebase Auth sign-in, sign-out, loading, unauthenticated, denied, and password-reset states.
- Factual athlete/coach dashboard metric views.
- Coach-athlete sharing and permission editor UI.
- Platform-neutral HealthProvider with mocked HealthKit import preview.

Not implemented yet:

- Background audio.
- GPS tracking.
- Locked-screen cue execution.
- Full production charts.
- Production onboarding.
- Self-service sign-up.
- Real HealthKit native module wiring.
- Automatic progression recommendations.

## Install

From the repository root:

```sh
corepack pnpm install
```

## Configure The Web App

Create a local env file from the example:

```sh
cp apps/web/.env.example apps/web/.env.local
```

Fill these required values from Firebase:

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

Optional values:

- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`

For local emulator work, keep:

```sh
NEXT_PUBLIC_USE_FIREBASE_EMULATORS=true
```

## Run Firebase Emulators

Start Firebase emulators from the repository root:

```sh
firebase emulators:start
```

Configured ports:

- Auth: `9099`
- Firestore: `8080`
- Emulator UI: `4000`

## Run The Web Dashboard

Start the web app:

```sh
corepack pnpm --filter web dev
```

Open the URL printed by Next.js, usually:

```txt
http://localhost:3000
```

The root route redirects to the athlete dashboard. If the user is not signed in, the protected shell sends them to `/login`.

## Login Flow

The current login screen uses Firebase email/password auth. Sign-up is not enabled in this branch; users are manually created or seeded in Firebase Auth. Password reset is available from the login screen.

If Firebase env variables are missing, the screen shows a setup/configuration error in Hebrew. If Firebase is configured but credentials fail, it shows a login failure message in Hebrew.

Firebase Auth is the identity layer for both mobile and web. Firestore stores app profiles, roles, coach-athlete links, permissions, and audit metadata. Passwords and custom credentials are not stored in Firestore.

Dynamic coach-athlete permissions are Firestore link fields:

- `viewDashboard`
- `viewRawLogs`
- `editPlan`
- active/revoked link status

Firebase custom claims, if added later, should be limited to coarse global roles such as admin or organization-level access.

## Current Dashboard Views

Available protected routes:

- `/dashboard/athlete`
- `/dashboard/coach`
- `/dashboard/plan-editor`
- `/dashboard/sharing`

Dashboards show factual completion, strength, running, heart-rate, RPE, and pain data only. They do not recommend progression. The plan editor demonstrates version editing behavior with seed data and repository-shaped save logic. Sharing demonstrates invite, approve, revoke, and permission editing state.

`viewDashboard` allows linked coaches to see summary dashboard data. `viewRawLogs` gates raw workout log/detail access. Revoked links remove access.

## Configure The Mobile App

Create a local env file from the example when testing real Firebase Auth in Expo:

```sh
cp apps/mobile/.env.example apps/mobile/.env
```

Fill the required Expo public Firebase values:

- `EXPO_PUBLIC_FIREBASE_API_KEY`
- `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `EXPO_PUBLIC_FIREBASE_PROJECT_ID`
- `EXPO_PUBLIC_FIREBASE_APP_ID`

For local emulator work, keep:

```sh
EXPO_PUBLIC_USE_FIREBASE_EMULATORS=true
```

## Run The Mobile App With Expo Go

Start the Expo development server:

```sh
corepack pnpm --filter mobile start
```

Use Expo Go to scan the QR code, or run one of:

```sh
corepack pnpm --filter mobile ios
corepack pnpm --filter mobile android
```

The mobile app is intentionally Expo Go-compatible in this branch. There are no native `ios/` or `android/` folders.

Implemented mobile areas:

- Hebrew RTL tab shell.
- Firebase Auth sign-in/sign-out/password-reset UI.
- Today screen placeholder.
- Strength logging flow.
- Mocked run import preview through `HealthProvider`.
- Cue preview/rest cue display.
- Settings/progress/survey placeholders.

Not supported in Expo Go in this branch:

- Real HealthKit native import.
- Background audio.
- GPS tracking.
- Locked-screen cue execution.

Those require later native work with Expo Dev Client or native builds. Generated Expo prebuild `ios/` and `android/` folders must not be committed in this branch.

## HealthKit Real-Device Checklist

The current implementation includes a platform-neutral `HealthProvider` interface and mock/test provider. Real HealthKit support should be added through an Expo Dev Client-compatible path: a config plugin, an existing native-capable package, or a dedicated native module package if needed.

Before claiming real HealthKit support:

- Build a Dev Client or native-capable iOS build.
- Request HealthKit workout, distance, duration, energy, and heart-rate read permissions.
- Import a recent running workout on a real iPhone.
- Confirm missing heart-rate data shows: `לא נמצא מקור דופק לאימון הזה`.
- Confirm no Apple Watch dependency is required for importing workouts that exist in Apple Health.
- Confirm this branch does not write back to HealthKit.
- Do not commit generated `ios/` or `android/` folders.

## Checks

Run all current checks:

```sh
corepack pnpm typecheck
corepack pnpm test
corepack pnpm lint
```

Package-specific examples:

```sh
corepack pnpm --filter @fitness/core test
corepack pnpm --filter @fitness/workout-engine test
corepack pnpm --filter @fitness/firebase test
corepack pnpm --filter web test
corepack pnpm --filter mobile test
```

Current lint scripts are placeholders in several packages. Typecheck, unit tests, and integration-style repository tests are the main automated checks at this stage.

## Product Guardrails

- The system records and displays training data.
- It does not recommend automatic progression.
- Athletes and coaches manually edit plans.
- Plan edits create new versions.
- Logs retain `planVersionId` and target snapshots.
- Cue scheduling in this branch is preview/planning only, not reliable background execution.
