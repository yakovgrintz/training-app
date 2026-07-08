import type { ExerciseSetLog, ExerciseLogSummary } from '../domain/types';

export const calculateStrengthSummary = (sets: ExerciseSetLog[]): ExerciseLogSummary => {
  const totalReps = sets.reduce((sum, set) => sum + (set.actualReps ?? 0), 0);
  const bestSetReps = sets.reduce((best, set) => Math.max(best, set.actualReps ?? 0), 0);
  const totalSeconds = sets.reduce((sum, set) => sum + (set.actualSeconds ?? 0), 0);
  const volumeKg = sets.reduce((sum, set) => {
    const reps = set.actualReps ?? 0;
    const load = set.loadKg ?? 0;
    return sum + reps * load;
  }, 0);

  return {
    totalReps: totalReps || undefined,
    bestSetReps: bestSetReps || undefined,
    totalSeconds: totalSeconds || undefined,
    volumeKg: volumeKg || undefined,
  };
};
