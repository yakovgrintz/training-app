import { calculateDashboardSummary, seedPlanVersion, seedTrainingPlan, type WorkoutLog } from '@fitness/core';

const strengthWorkout = seedPlanVersion.workouts.find((workout) => workout.type === 'strength') ?? seedPlanVersion.workouts[0];
const strengthExercise = strengthWorkout?.plannedExercises[0];
const strengthExerciseLog = {
  ...(strengthExercise ? { plannedExerciseId: strengthExercise.id } : {}),
  exerciseId: strengthExercise?.exerciseId ?? 'push-up',
  nameHeSnapshot: strengthExercise?.nameHeSnapshot ?? '',
  targetTextHe: strengthExercise?.targetTextHe ?? '',
  sets: [{ setNumber: 1, actualReps: 12, rpe1to10: 7 }],
  summary: { totalReps: 12, bestSetReps: 12, completionRate: 1 },
};

const sampleLogs: WorkoutLog[] = [
  {
    id: 'web-log-strength',
    athleteId: seedTrainingPlan.athleteId,
    planId: seedTrainingPlan.id,
    planVersionId: seedPlanVersion.id,
    plannedWorkoutId: strengthWorkout?.id ?? 'strength',
    date: '2026-07-08',
    type: 'strength',
    source: 'manual',
    status: 'completed',
    exercises: [
      strengthExerciseLog,
    ],
    survey: { difficulty1to10: 7, painLocation: 'none' },
    createdAt: '2026-07-08T10:00:00.000Z',
    updatedAt: '2026-07-08T10:00:00.000Z',
  },
  {
    id: 'web-log-run',
    athleteId: seedTrainingPlan.athleteId,
    planId: seedTrainingPlan.id,
    planVersionId: seedPlanVersion.id,
    plannedWorkoutId: seedPlanVersion.workouts[0]?.id ?? 'run',
    date: '2026-07-07',
    type: 'run',
    source: 'healthkit_import',
    status: 'completed',
    exercises: [],
    run: {
      platform: 'ios_healthkit',
      externalWorkoutId: 'sample-run',
      startTime: '2026-07-07T06:00:00.000Z',
      endTime: '2026-07-07T06:34:00.000Z',
      durationSeconds: 2040,
      distanceMeters: 5200,
    },
    survey: { difficulty1to10: 6, painLocation: 'shin', painSeverity1to10: 2 },
    createdAt: '2026-07-07T07:00:00.000Z',
    updatedAt: '2026-07-07T07:00:00.000Z',
  },
];

export const useAthleteDashboard = () => {
  const summary = calculateDashboardSummary({
    plannedWorkouts: seedPlanVersion.workouts.length,
    logs: sampleLogs,
  });

  return {
    summary,
  };
};
