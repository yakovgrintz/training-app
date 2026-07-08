# HealthKit and Future Android Support

## Current iOS requirement

The athlete often runs using Apple Fitness. The app must import running workouts from Apple Health / HealthKit.

Imported metrics:

- Start time.
- End time.
- Duration.
- Distance.
- Average pace.
- Active energy if available.
- Average heart rate if heart-rate samples exist.
- Max heart rate if heart-rate samples exist.
- Heart-rate sample count.

## Important limitation

An iPhone alone generally does not provide continuous heart-rate data during a run. Average heart rate is available only if another source wrote heart-rate samples to HealthKit, such as Apple Watch or a compatible external heart-rate sensor.

UI must handle missing heart-rate data gracefully:

```he
לא נמצא מקור דופק לאימון הזה
```

## HealthKit import flow

1. Request permissions.
2. Query recent running workouts.
3. Let athlete select the workout.
4. Import metrics.
5. Query heart-rate samples within workout start/end time.
6. Calculate avg/max heart rate if samples exist.
7. Save imported metrics in `WorkoutLog.run`.
8. Ask athlete to fill survey.

## Future Android

Use an abstraction layer.

```ts
export type HealthProvider = {
  requestPermissions: () => Promise<void>;
  getRecentRunningWorkouts: (input: GetRecentRunsInput) => Promise<ImportedRunMetrics[]>;
};
```

Implementations:

- iOS: HealthKit.
- Android future: Health Connect.
- Test/dev: mock provider.

## Native module tasks

### iOS v1

- Read running workouts.
- Return duration/distance/energy.
- Return avg/max heart rate when samples exist.

### iOS v2

- Guided run location tracking.
- Native audio cues.
- Optional write completed guided run to HealthKit.

### Android later

- Health Connect import.
- Foreground-service guided workout tracking.
- Audio cues.
