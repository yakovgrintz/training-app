import type { ExerciseSetLog, ExerciseLogSummary } from '../domain/types';

export const calculateTotalReps = (sets: ExerciseSetLog[]) => {
  return sets.reduce((sum, set) => sum + (set.actualReps ?? 0), 0);
};

export const calculateBestSetReps = (sets: ExerciseSetLog[]) => {
  return sets.reduce((best, set) => Math.max(best, set.actualReps ?? 0), 0);
};

export const calculateTotalSeconds = (sets: ExerciseSetLog[]) => {
  return sets.reduce((sum, set) => sum + (set.actualSeconds ?? 0), 0);
};

export const calculateVolumeKg = (sets: ExerciseSetLog[]) => {
  return sets.reduce((sum, set) => {
    const reps = set.actualReps ?? 0;
    const load = set.loadKg ?? 0;
    return sum + reps * load;
  }, 0);
};

export const calculateCompletionRate = (completed: number, planned: number) => {
  if (planned <= 0 || completed < 0) {
    return undefined;
  }

  return Math.min(completed / planned, 1);
};

export const calculateStrengthSummary = (sets: ExerciseSetLog[]): ExerciseLogSummary => {
  const totalReps = calculateTotalReps(sets);
  const bestSetReps = calculateBestSetReps(sets);
  const totalSeconds = calculateTotalSeconds(sets);
  const volumeKg = calculateVolumeKg(sets);
  const summary: ExerciseLogSummary = {};

  if (totalReps > 0) {
    summary.totalReps = totalReps;
  }

  if (bestSetReps > 0) {
    summary.bestSetReps = bestSetReps;
  }

  if (totalSeconds > 0) {
    summary.totalSeconds = totalSeconds;
  }

  if (volumeKg > 0) {
    summary.volumeKg = volumeKg;
  }

  return summary;
};
