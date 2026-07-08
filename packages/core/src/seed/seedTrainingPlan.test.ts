import { describe, expect, it } from 'vitest';

import { seedExerciseLibrary, seedPlanVersion, seedTrainingPlan, seedTrainingWorkouts } from './seedTrainingPlan';

describe('seed training plan', () => {
  it('exports a first plan version with weekly workouts', () => {
    expect(seedTrainingPlan.activeVersionId).toBe(seedPlanVersion.id);
    expect(seedPlanVersion.versionNumber).toBe(1);
    expect(seedTrainingWorkouts).toHaveLength(7);
  });

  it('includes built-in exercises used by planned workouts', () => {
    const exerciseIds = new Set(seedExerciseLibrary.map((exercise) => exercise.id));
    const plannedExerciseIds = seedTrainingWorkouts.flatMap((workout) => workout.plannedExercises.map((exercise) => exercise.exerciseId));

    plannedExerciseIds.forEach((exerciseId) => {
      expect(exerciseIds.has(exerciseId)).toBe(true);
    });
  });
});
