import { describe, expect, it } from 'vitest';

import type { CoachAthleteLink } from '../domain/types';
import { getDashboardAccessState, getPlanEditAccessState } from './accessState';

const link: CoachAthleteLink = {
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
  createdAt: '2026-07-09T08:00:00.000Z',
  updatedAt: '2026-07-09T08:00:00.000Z',
};

describe('access state helpers', () => {
  it('blocks unauthenticated users', () => {
    expect(getDashboardAccessState({ authUserId: null, athleteId: 'athlete-1', link: null })).toEqual({ status: 'unauthenticated' });
  });

  it('allows athlete access to own dashboard and logs', () => {
    expect(getDashboardAccessState({ authUserId: 'athlete-1', athleteId: 'athlete-1', link: null, requireRawLogs: true })).toEqual({ status: 'allowed' });
  });

  it('allows linked coach summary but blocks raw logs without permission', () => {
    expect(getDashboardAccessState({ authUserId: 'coach-1', athleteId: 'athlete-1', link })).toEqual({ status: 'allowed' });
    expect(getDashboardAccessState({ authUserId: 'coach-1', athleteId: 'athlete-1', link, requireRawLogs: true })).toEqual({
      status: 'permission_denied',
      reason: 'missing_permission',
    });
  });

  it('removes access for revoked links', () => {
    expect(getDashboardAccessState({ authUserId: 'coach-1', athleteId: 'athlete-1', link: { ...link, status: 'revoked' } })).toEqual({
      status: 'permission_denied',
      reason: 'missing_active_link',
    });
  });

  it('allows editPlan only when active permission exists', () => {
    expect(getPlanEditAccessState({ authUserId: 'coach-1', athleteId: 'athlete-1', link })).toEqual({ status: 'allowed' });
    expect(getPlanEditAccessState({ authUserId: 'coach-1', athleteId: 'athlete-1', link: { ...link, permissions: { ...link.permissions, editPlan: false } } })).toEqual({
      status: 'permission_denied',
      reason: 'missing_permission',
    });
  });
});
