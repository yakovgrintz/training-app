import type { Exercise, PlanVersion, PlannedExercise, PlannedWorkout, TrainingPlan } from '@fitness/core';

export type PlanEditorPermission = {
  isOwner: boolean;
  canEditPlan: boolean;
};

export type PlanEditorState = {
  plan: TrainingPlan;
  versions: PlanVersion[];
  activeVersion: PlanVersion;
  draftWorkouts: PlannedWorkout[];
  selectedWorkoutId: string | null;
  exerciseLibrary: Exercise[];
  customExerciseNameHe: string;
  changeReasonHe: string;
  permission: PlanEditorPermission;
};

export type PlanEditorSaveCommand = {
  canSave: boolean;
  reasonHe: string | null;
};

export type WorkoutPatch = Partial<Pick<PlannedWorkout, 'nameHe' | 'type' | 'dayOfWeek' | 'notesHe'>>;

export type PlannedExercisePatch = Partial<Pick<PlannedExercise, 'targetTextHe' | 'targetSets' | 'targetRepsMin' | 'targetRepsMax' | 'restSeconds'>>;
