import type { ImportedRunMetrics, PlannedWorkout, WorkoutLog, WorkoutSurvey } from '../domain/types';

export type GetRecentRunsInput = {
  limit: number;
  fromDate?: string;
};

export type ImportedRunCandidate = ImportedRunMetrics & {
  id: string;
  titleHe: string;
};

export type HealthProviderResult<T> =
  | { ok: true; value: T }
  | { ok: false; reason: 'permission_denied' | 'unsupported_platform' | 'native_module_unavailable' };

export type HealthProvider = {
  requestPermissions: () => Promise<HealthProviderResult<void>>;
  getRecentRunningWorkouts: (input: GetRecentRunsInput) => Promise<HealthProviderResult<ImportedRunCandidate[]>>;
};

export type BuildImportedRunLogInput = {
  id: string;
  athleteId: string;
  planId: string;
  planVersionId: string;
  plannedWorkout: PlannedWorkout;
  importedRun: ImportedRunCandidate;
  survey: WorkoutSurvey;
  createdAt: string;
  updatedAt: string;
};

export const hasHeartRateSource = (run: ImportedRunMetrics) => {
  return (run.heartRateSampleCount ?? 0) > 0 && run.avgHeartRateBpm !== undefined && run.maxHeartRateBpm !== undefined;
};

export const buildImportedRunWorkoutLog = (input: BuildImportedRunLogInput): WorkoutLog => {
  return {
    id: input.id,
    athleteId: input.athleteId,
    planId: input.planId,
    planVersionId: input.planVersionId,
    plannedWorkoutId: input.plannedWorkout.id,
    date: input.importedRun.startTime.slice(0, 10),
    type: input.plannedWorkout.type === 'mixed' ? 'mixed' : 'run',
    source: 'healthkit_import',
    status: 'completed',
    exercises: [],
    run: input.importedRun,
    survey: input.survey,
    createdAt: input.createdAt,
    updatedAt: input.updatedAt,
  };
};

export const createMockHealthProvider = (runs: ImportedRunCandidate[]): HealthProvider => {
  return {
    requestPermissions: async () => ({ ok: true, value: undefined }),
    getRecentRunningWorkouts: async (input) => ({ ok: true, value: runs.slice(0, input.limit) }),
  };
};

export const createUnsupportedHealthProvider = (): HealthProvider => {
  return {
    requestPermissions: async () => ({ ok: false, reason: 'unsupported_platform' }),
    getRecentRunningWorkouts: async () => ({ ok: false, reason: 'unsupported_platform' }),
  };
};
