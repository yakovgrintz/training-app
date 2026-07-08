import { describe, expect, it } from 'vitest';

import type { CoachAthleteLink } from '@fitness/core';
import { canEditAthletePlan, canViewAthleteDashboard, canViewRawLogs } from './permissions';

const activeLink: CoachAthleteLink = {
  id: 'coach-1_athlete-1',
  coachId: 'coach-1',
  athleteId: 'athlete-1',
  status: 'active',
  permissions: {
    viewDashboard: true,
    viewRawLogs: false,
    editPlan: true,
    addExercises: false,
    comment: false,
  },
  createdAt: '2026-07-08T08:00:00.000Z',
  updatedAt: '2026-07-08T08:00:00.000Z',
};

describe('permissions', () => {
  it('allows athletes to access their own data', () => {
    expect(canViewAthleteDashboard('athlete-1', 'athlete-1', null)).toBe(true);
    expect(canViewRawLogs('athlete-1', 'athlete-1', null)).toBe(true);
    expect(canEditAthletePlan('athlete-1', 'athlete-1', null)).toBe(true);
  });

  it('requires explicit active coach permissions', () => {
    expect(canViewAthleteDashboard('coach-1', 'athlete-1', activeLink)).toBe(true);
    expect(canEditAthletePlan('coach-1', 'athlete-1', activeLink)).toBe(true);
    expect(canViewRawLogs('coach-1', 'athlete-1', activeLink)).toBe(false);
    expect(canViewAthleteDashboard('coach-1', 'athlete-1', { ...activeLink, status: 'revoked' })).toBe(false);
  });
});
