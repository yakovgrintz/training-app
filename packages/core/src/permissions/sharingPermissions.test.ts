import { describe, expect, it } from 'vitest';

import type { CoachAthleteLink } from '../domain/types';
import { revokeCoachAthleteLink, updateCoachAthletePermissions } from './sharingPermissions';

const link: CoachAthleteLink = {
  id: 'coach-1_athlete-1',
  coachId: 'coach-1',
  athleteId: 'athlete-1',
  status: 'active',
  permissions: {
    viewDashboard: true,
    viewRawLogs: false,
    editPlan: false,
    addExercises: false,
    comment: false,
  },
  createdAt: '2026-07-09T08:00:00.000Z',
  updatedAt: '2026-07-09T08:00:00.000Z',
};

describe('sharing permissions', () => {
  it('revokes active link', () => {
    expect(revokeCoachAthleteLink(link, '2026-07-09T09:00:00.000Z')).toMatchObject({
      status: 'revoked',
      updatedAt: '2026-07-09T09:00:00.000Z',
    });
  });

  it('updates dynamic permissions in Firestore-shaped link data', () => {
    const updated = updateCoachAthletePermissions({
      link,
      permissions: { ...link.permissions, viewRawLogs: true, editPlan: true },
      updatedAt: '2026-07-09T09:00:00.000Z',
    });

    expect(updated.permissions.viewRawLogs).toBe(true);
    expect(updated.permissions.editPlan).toBe(true);
    expect(link.permissions.viewRawLogs).toBe(false);
  });
});
