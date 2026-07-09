import { calculateDashboardSummary, filterLinkedAthletes, seedPlanVersion, type CoachAthleteLink, type WorkoutLog } from '@fitness/core';

const sampleLinks: CoachAthleteLink[] = [
  {
    id: 'coach-demo_athlete-seed',
    coachId: 'coach-demo',
    athleteId: 'athlete-seed',
    status: 'active',
    permissions: {
      viewDashboard: true,
      viewRawLogs: false,
      editPlan: true,
      addExercises: false,
      comment: true,
    },
    createdAt: '2026-07-08T00:00:00.000Z',
    updatedAt: '2026-07-08T00:00:00.000Z',
  },
];

const sampleLogs: WorkoutLog[] = [
  {
    id: 'coach-summary-log',
    athleteId: 'athlete-seed',
    planId: 'seed-plan',
    planVersionId: seedPlanVersion.id,
    plannedWorkoutId: seedPlanVersion.workouts[0]?.id ?? 'run',
    date: '2026-07-08',
    type: 'run',
    source: 'manual',
    status: 'completed',
    exercises: [],
    survey: { difficulty1to10: 6, painLocation: 'none' },
    createdAt: '2026-07-08T08:00:00.000Z',
    updatedAt: '2026-07-08T08:00:00.000Z',
  },
];

export const useCoachDashboard = () => {
  const linkedAthleteIds = filterLinkedAthletes(sampleLinks);
  const activeLink = sampleLinks[0] ?? null;
  const summary = calculateDashboardSummary({
    plannedWorkouts: seedPlanVersion.workouts.length,
    logs: sampleLogs,
  });

  return {
    activeLink,
    linkedAthleteIds,
    summary,
  };
};
