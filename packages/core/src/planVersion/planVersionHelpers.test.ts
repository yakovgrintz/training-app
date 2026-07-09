import { describe, expect, it } from 'vitest';

import type { PlanVersion } from '../domain/types';
import { createNextPlanVersion, canSavePlanVersion } from './planVersionHelpers';

const previousVersion: PlanVersion = {
  id: 'version-1',
  planId: 'plan-1',
  athleteId: 'athlete-1',
  versionNumber: 1,
  createdByUserId: 'athlete-1',
  createdByRole: 'athlete',
  changeReasonHe: 'גרסה ראשונה',
  workouts: [
    {
      id: 'workout-1',
      nameHe: 'כוח',
      type: 'strength',
      dayOfWeek: 0,
      plannedExercises: [],
    },
  ],
  createdAt: '2026-07-09T08:00:00.000Z',
};

describe('plan version helpers', () => {
  it('creates the next immutable plan version with required metadata', () => {
    const next = createNextPlanVersion({
      previousVersion,
      workouts: previousVersion.workouts,
      createdByUserId: 'coach-1',
      createdByRole: 'coach',
      changeReasonHe: 'עדכון ידני',
      createdAt: '2026-07-09T09:00:00.000Z',
      versionId: 'version-2',
    });

    expect(next).toMatchObject({
      id: 'version-2',
      planId: 'plan-1',
      athleteId: 'athlete-1',
      versionNumber: 2,
      createdByUserId: 'coach-1',
      createdByRole: 'coach',
      changeReasonHe: 'עדכון ידני',
      createdAt: '2026-07-09T09:00:00.000Z',
    });
    expect(next.workouts).toEqual(previousVersion.workouts);
    expect(next.workouts).not.toBe(previousVersion.workouts);
  });

  it('requires edit permission or ownership and change reason before saving', () => {
    expect(canSavePlanVersion({ isOwner: true, canEditPlan: false, changeReasonHe: 'עדכון' })).toBe(true);
    expect(canSavePlanVersion({ isOwner: false, canEditPlan: true, changeReasonHe: 'עדכון' })).toBe(true);
    expect(canSavePlanVersion({ isOwner: false, canEditPlan: false, changeReasonHe: 'עדכון' })).toBe(false);
    expect(canSavePlanVersion({ isOwner: true, canEditPlan: false, changeReasonHe: ' ' })).toBe(false);
  });
});
