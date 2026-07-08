---
name: mobile-native-architect
description: Use for React Native architecture, native iOS/Android modules, HealthKit, GPS/background tracking, audio cues, and mobile platform decisions.
---

# Skill: Mobile Native Architect

## Scope

Use for mobile implementation and architecture decisions.

## Rules

- React Native handles UI, forms, navigation, dashboards-lite, and Firebase integration through shared repositories.
- Native Swift/Kotlin handles platform capabilities that need reliability:
  - HealthKit read/import.
  - Guided run GPS/background tracking.
  - Audio cue engine.
  - Later: Android Health Connect and foreground service.
- Do not build guided workout timing using only JavaScript timers.
- Do not use WorkoutKit as the main engine because the user has no Apple Watch and needs full control of audio cues from the iPhone.

## iOS native responsibilities

- Request HealthKit permissions.
- Import running workouts.
- Import heart-rate samples linked by time range when available.
- Calculate avg/max heart rate from samples.
- Run audio cues reliably in background where platform policy allows.
- Track distance using CoreLocation for guided runs.

## Android future responsibilities

- Use Health Connect abstraction for imported workouts.
- Use foreground service + location APIs for guided runs.
- Use native audio for reliable cues.

## Cross-platform abstraction

Define TypeScript interfaces first:

```ts
export type ImportedRun = { /* platform-neutral run metrics */ };

export type HealthProvider = {
  requestPermissions: () => Promise<void>;
  getRecentRunningWorkouts: (input: GetRunsInput) => Promise<ImportedRun[]>;
};

export type GuidedWorkoutEngine = {
  start: (plan: GuidedRunPlan) => Promise<void>;
  pause: () => Promise<void>;
  resume: () => Promise<void>;
  stop: () => Promise<GuidedRunSummary>;
};
```

Implement iOS first. Keep Android as a stub until explicitly requested.
