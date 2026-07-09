import { describe, expect, it } from 'vitest';

import type { PlannedExercise, PlannedWorkout, WorkoutSurvey } from '../domain/types';
import { buildStrengthWorkoutLog } from './strengthLogBuilder';

const plannedExercise: PlannedExercise = {
  id: 'planned-push-up',
  exerciseId: 'push-up',
  nameHeSnapshot: 'שכיבות סמיכה',
  order: 1,
  targetSets: 2,
  targetRepsMin: 10,
  targetRepsMax: 12,
  targetTextHe: '2 סטים, 10–12 חזרות',
};

const plannedWorkout: PlannedWorkout = {
  id: 'workout-1',
  nameHe: 'כוח',
  type: 'strength',
  dayOfWeek: 0,
  plannedExercises: [plannedExercise],
};

const survey: WorkoutSurvey = {
  difficulty1to10: 6,
  painLocation: 'none',
};

const baseInput = {
  id: 'log-1',
  athleteId: 'athlete-1',
  planId: 'plan-1',
  planVersionId: 'version-1',
  plannedWorkout,
  date: '2026-07-09',
  status: 'completed' as const,
  exercises: [
    {
      plannedExercise,
      sets: [
        { setNumber: 1, actualReps: 10 },
        { setNumber: 2, actualReps: 12 },
      ],
    },
  ],
  survey,
  createdAt: '2026-07-09T08:00:00.000Z',
  updatedAt: '2026-07-09T08:00:00.000Z',
};

describe('buildStrengthWorkoutLog', () => {
  it('builds a log with plan version and target snapshots', () => {
    const result = buildStrengthWorkoutLog(baseInput);

    expect(result.ok).toBe(true);
    if (!result.ok) {
      return;
    }
    expect(result.log.planVersionId).toBe('version-1');
    expect(result.log.exercises[0]).toMatchObject({
      plannedExerciseId: 'planned-push-up',
      exerciseId: 'push-up',
      nameHeSnapshot: 'שכיבות סמיכה',
      targetTextHe: '2 סטים, 10–12 חזרות',
      summary: {
        totalReps: 22,
        bestSetReps: 12,
        completionRate: 1,
      },
    });
  });

  it('requires planVersionId', () => {
    const result = buildStrengthWorkoutLog({ ...baseInput, planVersionId: ' ' });
    expect(result).toEqual({ ok: false, errors: ['missing_plan_version'] });
  });

  it('requires survey for completed logs', () => {
    const { survey: _survey, ...inputWithoutSurvey } = baseInput;
    const result = buildStrengthWorkoutLog(inputWithoutSurvey);
    expect(result).toEqual({ ok: false, errors: ['missing_survey'] });
  });

  it('allows skipped logs without survey', () => {
    const { survey: _survey, ...inputWithoutSurvey } = baseInput;
    const result = buildStrengthWorkoutLog({ ...inputWithoutSurvey, status: 'skipped', exercises: [] });
    expect(result.ok).toBe(true);
  });
});
