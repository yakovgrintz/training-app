import type { ExerciseLog, ExerciseSetLog, PlannedExercise, PlannedWorkout, WorkoutLog, WorkoutSurvey } from '../domain/types';
import { calculateCompletionRate, calculateStrengthSummary } from '../metrics/strengthMetrics';

export type StrengthLogStatus = 'completed' | 'partial' | 'skipped';

export type StrengthExerciseDraft = {
  plannedExercise: PlannedExercise;
  sets: ExerciseSetLog[];
};

export type BuildStrengthWorkoutLogInput = {
  id: string;
  athleteId: string;
  planId: string;
  planVersionId: string;
  plannedWorkout: PlannedWorkout;
  date: string;
  status: StrengthLogStatus;
  exercises: StrengthExerciseDraft[];
  survey?: WorkoutSurvey;
  createdAt: string;
  updatedAt: string;
};

export type StrengthLogValidationError =
  | 'missing_plan_version'
  | 'missing_survey'
  | 'unsupported_workout_type'
  | 'missing_target_snapshot';

export type StrengthLogBuildResult =
  | { ok: true; log: WorkoutLog }
  | { ok: false; errors: StrengthLogValidationError[] };

const toExerciseLog = (draft: StrengthExerciseDraft): ExerciseLog => {
  const plannedExercise = draft.plannedExercise;
  const completedSets = draft.sets.filter((set) => (set.actualReps ?? set.actualSeconds ?? 0) > 0).length;
  const summary = calculateStrengthSummary(draft.sets);
  const completionRate = calculateCompletionRate(completedSets, plannedExercise.targetSets ?? draft.sets.length);

  if (completionRate !== undefined) {
    summary.completionRate = completionRate;
  }

  return {
    plannedExerciseId: plannedExercise.id,
    exerciseId: plannedExercise.exerciseId,
    nameHeSnapshot: plannedExercise.nameHeSnapshot,
    targetTextHe: plannedExercise.targetTextHe,
    sets: draft.sets,
    summary,
  };
};

export const buildStrengthWorkoutLog = (input: BuildStrengthWorkoutLogInput): StrengthLogBuildResult => {
  const errors: StrengthLogValidationError[] = [];

  if (input.planVersionId.trim().length === 0) {
    errors.push('missing_plan_version');
  }

  if (input.status !== 'skipped' && !input.survey) {
    errors.push('missing_survey');
  }

  if (input.plannedWorkout.type !== 'strength' && input.plannedWorkout.type !== 'mixed') {
    errors.push('unsupported_workout_type');
  }

  if (input.exercises.some((draft) => draft.plannedExercise.nameHeSnapshot.trim().length === 0 || draft.plannedExercise.targetTextHe.trim().length === 0)) {
    errors.push('missing_target_snapshot');
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  const fallbackSurvey: WorkoutSurvey = {
    difficulty1to10: 1,
    painLocation: 'none',
  };

  return {
    ok: true,
    log: {
      id: input.id,
      athleteId: input.athleteId,
      planId: input.planId,
      planVersionId: input.planVersionId,
      plannedWorkoutId: input.plannedWorkout.id,
      date: input.date,
      type: input.plannedWorkout.type === 'mixed' ? 'mixed' : 'strength',
      source: 'manual',
      status: input.status,
      exercises: input.exercises.map(toExerciseLog),
      survey: input.survey ?? fallbackSurvey,
      createdAt: input.createdAt,
      updatedAt: input.updatedAt,
    },
  };
};
