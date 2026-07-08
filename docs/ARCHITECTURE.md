# Architecture

## 1. High-level architecture

```txt
apps/mobile          React Native mobile app
apps/web             Next.js web dashboard
packages/core        Shared domain models, metrics, plan/version logic
packages/firebase    Firebase Auth, Firestore repositories, path builders
packages/workout-engine Shared cue/segment planning logic
packages/ui          Optional shared design tokens/components later
```

## 2. Runtime architecture

```txt
Mobile UI / Web UI
  ↓
Feature hooks
  ↓
Application services
  ↓
Repositories
  ↓
Firebase Auth / Firestore
```

Native platform services:

```txt
React Native JS
  ↓
Native module interface
  ↓
iOS Swift modules:
  - HealthKit import
  - Guided run GPS/audio engine
  - Background-safe cue playback where possible

Future Android Kotlin modules:
  - Health Connect import
  - Foreground-service guided workout engine
```

## 3. Why React Native + Next.js + Firebase

- React Native gives mobile app with native integration points.
- Next.js gives desktop dashboard and editor.
- Firebase Auth can be shared by mobile and web.
- Firestore works well for structured user/workout data and real-time dashboard updates.
- Shared TypeScript packages prevent duplicated business logic.

## 4. Module boundaries

### apps/mobile

Responsible for:

- Mobile UI.
- Workout execution UX.
- Local screen state.
- Calls to repositories/hooks.
- Native module bridges.

Must not:

- Hardcode Firestore paths.
- Implement business metrics directly in components.
- Decide automatic progression.

### apps/web

Responsible for:

- Dashboard UI.
- Plan editor UI.
- Coach-athlete management UI.
- Auth-gated routing.

Must not:

- Bypass repository layer.
- Allow editing without permission checks.

### packages/core

Responsible for:

- Domain types.
- Pure calculations.
- Plan version utilities.
- Metrics.
- Validation helpers.

Must not:

- Import React.
- Import Firebase.
- Import platform APIs.

### packages/firebase

Responsible for:

- Firebase app initialization.
- Firestore path builders.
- Repository implementations.
- Auth helpers.

Must not:

- Contain UI.
- Contain React Native or Next UI code.

### packages/workout-engine

Responsible for:

- Cue planning.
- Segment state machine.
- Shared workout execution model.

Must not:

- Use raw platform audio/location APIs directly.
- Persist data.

## 5. Plan versioning

Plan edits create new versions.
Workout logs always include `planVersionId`.
Historical logs must remain valid even if current plan changes.

## 6. Authentication and permissions

Firebase Auth is shared across mobile and web.
Role and sharing documents are stored in Firestore.
Security rules enforce access.

Permission checks exist at:

1. Firestore rules for actual security.
2. Repository/services for UX-level gating.

## 7. HealthKit and heart rate

HealthKit import is an iOS native module.
The app imports:

- Workout start/end.
- Duration.
- Distance.
- Active energy if available.
- Heart-rate samples in workout time range if available.
- Average and max heart rate calculated from samples.

If no heart-rate samples exist, save no heart-rate metrics and show a clear UI message.

## 8. Guided workout cues

The cue engine stores cue definitions as data.
The native runtime executes cues.

Cues can trigger by:

- Segment start.
- Segment end.
- Time before end.
- Distance before end.
- Rest start.
- Rest end.
- Manual next-set event.

## 9. Future commercial architecture

Prepare for:

- Organizations.
- Multiple coaches.
- Multiple athletes.
- Permission tiers.
- Audit logs.
- Billing later.

Do not implement billing initially.
