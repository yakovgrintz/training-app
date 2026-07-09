# How To Play The System

This document explains how to run the current foundation build locally. It covers tasks 00-03 only.

## Current Scope

Implemented:

- Monorepo workspace with strict TypeScript.
- Shared core domain models, seed training data, and metric utilities.
- Firebase client boundary, auth wrapper, Firestore path builders, and repositories.
- Firestore rules draft for ownership and coach-link permissions.
- Hebrew RTL web login screen and protected dashboard placeholders.

Not implemented yet:

- Real workout plan editor.
- Mobile workout flow.
- HealthKit import.
- Coach-athlete invitation UI.
- Full dashboards and charts.
- Production onboarding.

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

The current login screen uses Firebase email/password auth.

If Firebase env variables are missing, the screen shows a setup/configuration error in Hebrew. If Firebase is configured but credentials fail, it shows a login failure message in Hebrew.

## Current Dashboard Views

Available protected routes:

- `/dashboard/athlete`
- `/dashboard/coach`

These screens are placeholders. They show Hebrew RTL empty states and navigation only. They do not yet load real dashboard data.

## Checks

Run all current checks:

```sh
corepack pnpm typecheck
corepack pnpm test
corepack pnpm lint
```

Current lint scripts are placeholders in several packages. Typecheck and unit tests are the main automated checks at this stage.
