import type { CoachAthleteLink, WorkoutLog } from '../domain/types';
import { hasHeartRateSource } from '../health/healthProvider';

export type DashboardSummary = {
  plannedWorkouts: number;
  completedWorkouts: number;
  partialWorkouts: number;
  skippedWorkouts: number;
  completionRate: number;
  totalStrengthReps: number;
  bestSetReps: number;
  runningDistanceMeters: number;
  runningDurationSeconds: number;
  latestAvgHeartRateBpm?: number;
  latestMaxHeartRateBpm?: number;
  hasHeartRate: boolean;
  averageRpe?: number;
  painLogCount: number;
};

export const calculateDashboardSummary = (input: { plannedWorkouts: number; logs: WorkoutLog[] }): DashboardSummary => {
  const completedWorkouts = input.logs.filter((log) => log.status === 'completed').length;
  const partialWorkouts = input.logs.filter((log) => log.status === 'partial').length;
  const skippedWorkouts = input.logs.filter((log) => log.status === 'skipped').length;
  const strengthSets = input.logs.flatMap((log) => log.exercises.flatMap((exercise) => exercise.sets));
  const totalStrengthReps = strengthSets.reduce((sum, set) => sum + (set.actualReps ?? 0), 0);
  const bestSetReps = strengthSets.reduce((best, set) => Math.max(best, set.actualReps ?? 0), 0);
  const runLogs = input.logs.filter((log) => log.run);
  const runningDistanceMeters = runLogs.reduce((sum, log) => sum + (log.run?.distanceMeters ?? 0), 0);
  const runningDurationSeconds = runLogs.reduce((sum, log) => sum + (log.run?.durationSeconds ?? 0), 0);
  const latestHeartRateRun = [...runLogs].reverse().find((log) => log.run && hasHeartRateSource(log.run));
  const rpeValues = strengthSets.map((set) => set.rpe1to10).filter((value): value is number => value !== undefined);
  const averageRpe = rpeValues.length > 0 ? Math.round(rpeValues.reduce((sum, value) => sum + value, 0) / rpeValues.length) : undefined;
  const completionRate = input.plannedWorkouts > 0 ? (completedWorkouts + partialWorkouts * 0.5) / input.plannedWorkouts : 0;
  const summary: DashboardSummary = {
    plannedWorkouts: input.plannedWorkouts,
    completedWorkouts,
    partialWorkouts,
    skippedWorkouts,
    completionRate,
    totalStrengthReps,
    bestSetReps,
    runningDistanceMeters,
    runningDurationSeconds,
    hasHeartRate: Boolean(latestHeartRateRun?.run && hasHeartRateSource(latestHeartRateRun.run)),
    painLogCount: input.logs.filter((log) => log.survey.painLocation !== 'none').length,
  };

  if (latestHeartRateRun?.run?.avgHeartRateBpm !== undefined) {
    summary.latestAvgHeartRateBpm = latestHeartRateRun.run.avgHeartRateBpm;
  }

  if (latestHeartRateRun?.run?.maxHeartRateBpm !== undefined) {
    summary.latestMaxHeartRateBpm = latestHeartRateRun.run.maxHeartRateBpm;
  }

  if (averageRpe !== undefined) {
    summary.averageRpe = averageRpe;
  }

  return summary;
};

export const filterLinkedAthletes = (links: CoachAthleteLink[]) => {
  return links.filter((link) => link.status === 'active' && link.permissions.viewDashboard).map((link) => link.athleteId);
};
