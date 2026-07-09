import { describe, expect, it } from 'vitest';

import { buildStrengthWorkoutLog, seedPlanVersion, seedTrainingPlan } from '@fitness/core';

const workout = seedPlanVersion.workouts.find((item) => item.type === 'strength' || item.type === 'mixed') ?? seedPlanVersion.workouts[0];
const plannedExercise = workout?.plannedExercises[0];

if (!workout || !plannedExercise) {
  throw new Error('Seed plan must include a strength or mixed workout with an exercise.');
}

describe('strength logging flow rules', () => {
  it('gates completed save on survey', () => {
    const result = buildStrengthWorkoutLog({
      id: 'log-1',
      athleteId: seedTrainingPlan.athleteId,
      planId: seedTrainingPlan.id,
      planVersionId: seedPlanVersion.id,
      plannedWorkout: workout,
      date: '2026-07-09',
      status: 'completed',
      exercises: [{ plannedExercise, sets: [{ setNumber: 1, actualReps: 10 }] }],
      createdAt: '2026-07-09T08:00:00.000Z',
      updatedAt: '2026-07-09T08:00:00.000Z',
    });

    expect(result).toEqual({ ok: false, errors: ['missing_survey'] });
  });

  it('allows skipped save without survey', () => {
    const result = buildStrengthWorkoutLog({
      id: 'log-1',
      athleteId: seedTrainingPlan.athleteId,
      planId: seedTrainingPlan.id,
      planVersionId: seedPlanVersion.id,
      plannedWorkout: workout,
      date: '2026-07-09',
      status: 'skipped',
      exercises: [],
      createdAt: '2026-07-09T08:00:00.000Z',
      updatedAt: '2026-07-09T08:00:00.000Z',
    });

    expect(result.ok).toBe(true);
  });
});
