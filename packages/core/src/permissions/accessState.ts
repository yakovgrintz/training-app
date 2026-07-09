import type { CoachAthleteLink } from '../domain/types';

export type ProtectedAccessState =
  | { status: 'loading' }
  | { status: 'unauthenticated' }
  | { status: 'permission_denied'; reason: 'missing_active_link' | 'missing_permission' }
  | { status: 'allowed' };

export const getDashboardAccessState = (input: {
  authUserId: string | null;
  athleteId: string;
  link: CoachAthleteLink | null;
  requireRawLogs?: boolean;
}): ProtectedAccessState => {
  if (!input.authUserId) {
    return { status: 'unauthenticated' };
  }

  if (input.authUserId === input.athleteId) {
    return { status: 'allowed' };
  }

  if (!input.link || input.link.status !== 'active') {
    return { status: 'permission_denied', reason: 'missing_active_link' };
  }

  const permissionName = input.requireRawLogs ? 'viewRawLogs' : 'viewDashboard';

  if (!input.link.permissions[permissionName]) {
    return { status: 'permission_denied', reason: 'missing_permission' };
  }

  return { status: 'allowed' };
};

export const getPlanEditAccessState = (input: {
  authUserId: string | null;
  athleteId: string;
  link: CoachAthleteLink | null;
}): ProtectedAccessState => {
  if (!input.authUserId) {
    return { status: 'unauthenticated' };
  }

  if (input.authUserId === input.athleteId) {
    return { status: 'allowed' };
  }

  if (!input.link || input.link.status !== 'active') {
    return { status: 'permission_denied', reason: 'missing_active_link' };
  }

  if (!input.link.permissions.editPlan) {
    return { status: 'permission_denied', reason: 'missing_permission' };
  }

  return { status: 'allowed' };
};
