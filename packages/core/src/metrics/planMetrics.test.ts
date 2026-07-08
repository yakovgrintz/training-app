import { describe, expect, it } from 'vitest';

import type { WorkoutLog } from '../domain/types';
import { assertWorkoutLogReferencesPlanVersion, calculateWorkoutCompletionRate } from './planMetrics';

const baseLog: WorkoutLog = {
  id: 'log-1',
  athleteId: 'athlete-1',
  planId: 'plan-1',
  planVersionId: 'version-1',
  plannedWorkoutId: 'workout-1',
  date: '2026-07-08',
  type: 'strength',
  source: 'manual',
  status: 'completed',
  exercises: [],
  survey: {
    difficulty1to10: 5,
    painLocation: 'none',
  },
  createdAt: '2026-07-08T08:00:00.000Z',
  updatedAt: '2026-07-08T08:00:00.000Z',
};

describe('plan metrics', () => {
  it('calculates completion rate with partial credit', () => {
    expect(
      calculateWorkoutCompletionRate([
        baseLog,
        { ...baseLog, id: 'log-2', status: 'partial' },
        { ...baseLog, id: 'log-3', status: 'skipped' },
      ]),
    ).toBe(0.5);
  });

  it('requires workout logs to reference a plan version', () => {
    expect(assertWorkoutLogReferencesPlanVersion(baseLog)).toBe(true);
    expect(assertWorkoutLogReferencesPlanVersion({ ...baseLog, planVersionId: ' ' })).toBe(false);
  });
});
