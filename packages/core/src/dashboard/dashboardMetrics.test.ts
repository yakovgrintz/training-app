import { describe, expect, it } from 'vitest';

import type { CoachAthleteLink, WorkoutLog } from '../domain/types';
import { calculateDashboardSummary, filterLinkedAthletes } from './dashboardMetrics';

const baseLog: WorkoutLog = {
  id: 'log-1',
  athleteId: 'athlete-1',
  planId: 'plan-1',
  planVersionId: 'version-1',
  plannedWorkoutId: 'workout-1',
  date: '2026-07-09',
  type: 'mixed',
  source: 'manual',
  status: 'completed',
  exercises: [
    {
      plannedExerciseId: 'exercise-1',
      exerciseId: 'push-up',
      nameHeSnapshot: 'שכיבות סמיכה',
      targetTextHe: '10 חזרות',
      sets: [
        { setNumber: 1, actualReps: 10, rpe1to10: 6 },
        { setNumber: 2, actualReps: 12, rpe1to10: 8 },
      ],
      summary: { totalReps: 22, bestSetReps: 12 },
    },
  ],
  run: {
    platform: 'ios_healthkit',
    startTime: '2026-07-09T05:00:00.000Z',
    endTime: '2026-07-09T05:30:00.000Z',
    durationSeconds: 1800,
    distanceMeters: 5000,
    avgHeartRateBpm: 150,
    maxHeartRateBpm: 170,
    heartRateSampleCount: 20,
  },
  survey: {
    difficulty1to10: 6,
    painLocation: 'none',
  },
  createdAt: '2026-07-09T06:00:00.000Z',
  updatedAt: '2026-07-09T06:00:00.000Z',
};

describe('dashboard metrics', () => {
  it('calculates factual dashboard summary', () => {
    const partialLog: WorkoutLog = {
      id: 'log-2',
      athleteId: baseLog.athleteId,
      planId: baseLog.planId,
      planVersionId: baseLog.planVersionId,
      plannedWorkoutId: baseLog.plannedWorkoutId,
      date: baseLog.date,
      type: baseLog.type,
      source: baseLog.source,
      status: 'partial',
      exercises: baseLog.exercises,
      survey: baseLog.survey,
      createdAt: baseLog.createdAt,
      updatedAt: baseLog.updatedAt,
    };

    expect(calculateDashboardSummary({ plannedWorkouts: 2, logs: [baseLog, partialLog] })).toMatchObject({
      plannedWorkouts: 2,
      completedWorkouts: 1,
      partialWorkouts: 1,
      completionRate: 0.75,
      totalStrengthReps: 44,
      bestSetReps: 12,
      runningDistanceMeters: 5000,
      runningDurationSeconds: 1800,
      latestAvgHeartRateBpm: 150,
      latestMaxHeartRateBpm: 170,
      hasHeartRate: true,
      averageRpe: 7,
    });
  });

  it('filters linked athletes by active dashboard permission', () => {
    const links: CoachAthleteLink[] = [
      {
        id: 'active',
        coachId: 'coach-1',
        athleteId: 'athlete-1',
        status: 'active',
        permissions: { viewDashboard: true, viewRawLogs: false, editPlan: false, addExercises: false, comment: false },
        createdAt: '',
        updatedAt: '',
      },
      {
        id: 'revoked',
        coachId: 'coach-1',
        athleteId: 'athlete-2',
        status: 'revoked',
        permissions: { viewDashboard: true, viewRawLogs: true, editPlan: true, addExercises: true, comment: true },
        createdAt: '',
        updatedAt: '',
      },
    ];

    expect(filterLinkedAthletes(links)).toEqual(['athlete-1']);
  });
});
