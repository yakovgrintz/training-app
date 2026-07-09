import { describe, expect, it } from 'vitest';

import type { PlannedWorkout, WorkoutSurvey } from '../domain/types';
import { buildImportedRunWorkoutLog, createMockHealthProvider, createUnsupportedHealthProvider, hasHeartRateSource, type ImportedRunCandidate } from './healthProvider';

const run: ImportedRunCandidate = {
  id: 'run-1',
  titleHe: 'ריצת בוקר',
  platform: 'ios_healthkit',
  externalWorkoutId: 'external-1',
  startTime: '2026-07-09T05:00:00.000Z',
  endTime: '2026-07-09T05:30:00.000Z',
  durationSeconds: 1800,
  distanceMeters: 5000,
  avgPaceSecPerKm: 360,
  heartRateSampleCount: 0,
};

const plannedWorkout: PlannedWorkout = {
  id: 'run-workout',
  nameHe: 'ריצה',
  type: 'run',
  dayOfWeek: 0,
  plannedExercises: [],
};

const survey: WorkoutSurvey = {
  difficulty1to10: 5,
  painLocation: 'none',
};

describe('health provider helpers', () => {
  it('detects missing heart-rate source', () => {
    expect(hasHeartRateSource(run)).toBe(false);
    expect(hasHeartRateSource({ ...run, avgHeartRateBpm: 150, maxHeartRateBpm: 170, heartRateSampleCount: 12 })).toBe(true);
  });

  it('builds imported run workout log with plan version', () => {
    expect(
      buildImportedRunWorkoutLog({
        id: 'log-1',
        athleteId: 'athlete-1',
        planId: 'plan-1',
        planVersionId: 'version-1',
        plannedWorkout,
        importedRun: run,
        survey,
        createdAt: '2026-07-09T06:00:00.000Z',
        updatedAt: '2026-07-09T06:00:00.000Z',
      }),
    ).toMatchObject({
      planVersionId: 'version-1',
      plannedWorkoutId: 'run-workout',
      source: 'healthkit_import',
      run,
    });
  });

  it('mock provider returns recent runs', async () => {
    const provider = createMockHealthProvider([run]);
    await expect(provider.getRecentRunningWorkouts({ limit: 1 })).resolves.toEqual({ ok: true, value: [run] });
  });

  it('unsupported provider returns typed unsupported state', async () => {
    const provider = createUnsupportedHealthProvider();
    await expect(provider.requestPermissions()).resolves.toEqual({ ok: false, reason: 'unsupported_platform' });
  });
});
