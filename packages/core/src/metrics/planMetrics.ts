import type { WorkoutLog } from '../domain/types';

export const calculateWorkoutCompletionRate = (logs: WorkoutLog[]) => {
  if (logs.length === 0) {
    return undefined;
  }

  const completedCount = logs.filter((log) => log.status === 'completed').length;
  const partialCount = logs.filter((log) => log.status === 'partial').length;

  return (completedCount + partialCount * 0.5) / logs.length;
};

export const assertWorkoutLogReferencesPlanVersion = (log: WorkoutLog) => {
  return log.planVersionId.trim().length > 0;
};
