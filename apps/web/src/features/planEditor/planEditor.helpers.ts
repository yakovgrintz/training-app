import type { Cue, Exercise, PlannedExercise, PlannedWorkout } from '@fitness/core';

import type { PlannedExercisePatch, PlanEditorPermission, PlanEditorSaveCommand, WorkoutPatch } from './PlanEditor.types';
import { planEditorCopy } from './PlanEditor.copy';

export const getPlanEditorSaveCommand = (input: { permission: PlanEditorPermission; changeReasonHe: string }): PlanEditorSaveCommand => {
  const canSave = (input.permission.isOwner || input.permission.canEditPlan) && input.changeReasonHe.trim().length > 0;

  return {
    canSave,
    reasonHe: canSave ? null : planEditorCopy.readonlyReason,
  };
};

export const updateWorkout = (workouts: PlannedWorkout[], workoutId: string, patch: WorkoutPatch) => {
  return workouts.map((workout) => (workout.id === workoutId ? { ...workout, ...patch } : workout));
};

export const addExerciseToWorkout = (workouts: PlannedWorkout[], workoutId: string, exercise: Exercise): PlannedWorkout[] => {
  return workouts.map((workout) => {
    if (workout.id !== workoutId) {
      return workout;
    }

    const plannedExercise: PlannedExercise = {
      id: `planned-${exercise.id}-${workout.plannedExercises.length + 1}`,
      exerciseId: exercise.id,
      nameHeSnapshot: exercise.nameHe,
      order: workout.plannedExercises.length + 1,
      targetTextHe: exercise.measurementType === 'time' ? planEditorCopy.defaultTimeTarget : planEditorCopy.defaultRepsTarget,
    };

    return {
      ...workout,
      plannedExercises: [...workout.plannedExercises, plannedExercise],
    };
  });
};

export const updatePlannedExercise = (workouts: PlannedWorkout[], workoutId: string, plannedExerciseId: string, patch: PlannedExercisePatch) => {
  return workouts.map((workout) => {
    if (workout.id !== workoutId) {
      return workout;
    }

    return {
      ...workout,
      plannedExercises: workout.plannedExercises.map((exercise) => (exercise.id === plannedExerciseId ? { ...exercise, ...patch } : exercise)),
    };
  });
};

export const addCueToPlannedExercise = (workouts: PlannedWorkout[], workoutId: string, plannedExerciseId: string, cue: Cue) => {
  return workouts.map((workout) => {
    if (workout.id !== workoutId) {
      return workout;
    }

    return {
      ...workout,
      plannedExercises: workout.plannedExercises.map((exercise) =>
        exercise.id === plannedExerciseId ? { ...exercise, cues: [...(exercise.cues ?? []), cue] } : exercise,
      ),
    };
  });
};
