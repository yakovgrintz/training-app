# Data Model

## TypeScript domain model

All types live in `packages/core/src/domain`.

```ts
export type UserRole = 'athlete' | 'coach' | 'admin';

export type PermissionSet = {
  viewDashboard: boolean;
  viewRawLogs: boolean;
  editPlan: boolean;
  addExercises: boolean;
  comment: boolean;
};

export type CoachAthleteLink = {
  id: string;
  coachId: string;
  athleteId: string;
  status: 'pending' | 'active' | 'revoked';
  permissions: PermissionSet;
  createdAt: string;
  updatedAt: string;
};
```

## Exercises

```ts
export type ExerciseCategory =
  | 'push'
  | 'pull'
  | 'legs'
  | 'core'
  | 'run'
  | 'mobility'
  | 'other';

export type MeasurementType =
  | 'reps'
  | 'time'
  | 'distance'
  | 'load_reps'
  | 'mixed';

export type Exercise = {
  id: string;
  ownerUserId?: string;
  isBuiltIn: boolean;
  nameHe: string;
  category: ExerciseCategory;
  measurementType: MeasurementType;
  defaultRestSeconds?: number;
  instructionsHe?: string;
  commonMistakesHe?: string[];
  videoUrl?: string;
  createdAt: string;
  updatedAt: string;
};
```

## Plans and versions

```ts
export type TrainingPlan = {
  id: string;
  athleteId: string;
  activeVersionId: string;
  titleHe: string;
  createdAt: string;
  updatedAt: string;
};

export type PlanVersion = {
  id: string;
  planId: string;
  athleteId: string;
  versionNumber: number;
  createdByUserId: string;
  createdByRole: UserRole;
  changeReasonHe?: string;
  workouts: PlannedWorkout[];
  createdAt: string;
};

export type PlannedWorkout = {
  id: string;
  nameHe: string;
  type: 'strength' | 'run' | 'mixed' | 'rest' | 'test';
  dayOfWeek: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  plannedExercises: PlannedExercise[];
  runPlan?: GuidedRunPlan;
  notesHe?: string;
};

export type PlannedExercise = {
  id: string;
  exerciseId: string;
  nameHeSnapshot: string;
  order: number;
  targetSets?: number;
  targetRepsMin?: number;
  targetRepsMax?: number;
  targetDurationSeconds?: number;
  targetDistanceMeters?: number;
  restSeconds?: number;
  targetTextHe: string;
  cues?: Cue[];
  notesHe?: string;
};
```

## Cues

```ts
export type CueTrigger =
  | { type: 'segment_start' }
  | { type: 'segment_end' }
  | { type: 'time_before_end'; seconds: number }
  | { type: 'distance_before_end'; meters: number }
  | { type: 'rest_start' }
  | { type: 'rest_end' }
  | { type: 'manual_next_set' };

export type Cue = {
  id: string;
  trigger: CueTrigger;
  cueType: 'beep' | 'double_beep' | 'long_beep' | 'voice';
  textHe?: string;
  enabled: boolean;
};
```

## Running

```ts
export type RunSegment = {
  id: string;
  order: number;
  type: 'warmup' | 'run' | 'walk' | 'rest' | 'cooldown';
  targetDistanceMeters?: number;
  targetDurationSeconds?: number;
  cues: Cue[];
};

export type GuidedRunPlan = {
  segments: RunSegment[];
};

export type ImportedRunMetrics = {
  platform: 'ios_healthkit' | 'android_health_connect' | 'manual';
  externalWorkoutId?: string;
  startTime: string;
  endTime: string;
  durationSeconds: number;
  distanceMeters?: number;
  avgPaceSecPerKm?: number;
  activeEnergyKcal?: number;
  avgHeartRateBpm?: number;
  maxHeartRateBpm?: number;
  heartRateSampleCount?: number;
};
```

## Logs

```ts
export type WorkoutLog = {
  id: string;
  athleteId: string;
  planId: string;
  planVersionId: string;
  plannedWorkoutId: string;
  date: string;
  type: 'strength' | 'run' | 'mixed' | 'test';
  source: 'manual' | 'guided_run' | 'healthkit_import' | 'mixed';
  status: 'completed' | 'partial' | 'skipped';
  exercises: ExerciseLog[];
  run?: ImportedRunMetrics;
  survey: WorkoutSurvey;
  createdAt: string;
  updatedAt: string;
};

export type ExerciseLog = {
  plannedExerciseId?: string;
  exerciseId: string;
  nameHeSnapshot: string;
  targetTextHe: string;
  sets: ExerciseSetLog[];
  summary: ExerciseLogSummary;
};

export type ExerciseSetLog = {
  setNumber: number;
  targetReps?: number;
  actualReps?: number;
  targetSeconds?: number;
  actualSeconds?: number;
  loadKg?: number;
  reachedFailure?: boolean;
  rpe1to10?: number;
  notesHe?: string;
};

export type ExerciseLogSummary = {
  totalReps?: number;
  bestSetReps?: number;
  totalSeconds?: number;
  completionRate?: number;
  volumeKg?: number;
};
```

## Surveys

```ts
export type PainLocation =
  | 'none'
  | 'knee'
  | 'shin'
  | 'shoulder'
  | 'elbow'
  | 'back'
  | 'other';

export type WorkoutSurvey = {
  difficulty1to10: number;
  fatigue1to10?: number;
  motivation1to10?: number;
  painLocation: PainLocation;
  painSeverity1to10?: number;
  notesHe?: string;
};

export type TestSurvey = {
  id: string;
  athleteId: string;
  date: string;
  testType: 'monthly' | 'run_300' | 'run_3000' | 'strength' | 'other';
  results: Record<string, number | string | boolean | null>;
  survey: WorkoutSurvey;
  createdAt: string;
};
```
