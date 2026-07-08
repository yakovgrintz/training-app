import type { CoachAthleteLink } from '@fitness/core';

export type CoachPermissionName = keyof CoachAthleteLink['permissions'];

export const hasActiveCoachPermission = (link: CoachAthleteLink | null, permissionName: CoachPermissionName) => {
  return link?.status === 'active' && link.permissions[permissionName] === true;
};

export const canEditAthletePlan = (currentUserId: string, athleteId: string, link: CoachAthleteLink | null) => {
  return currentUserId === athleteId || hasActiveCoachPermission(link, 'editPlan');
};

export const canViewAthleteDashboard = (currentUserId: string, athleteId: string, link: CoachAthleteLink | null) => {
  return currentUserId === athleteId || hasActiveCoachPermission(link, 'viewDashboard');
};

export const canViewRawLogs = (currentUserId: string, athleteId: string, link: CoachAthleteLink | null) => {
  return currentUserId === athleteId || hasActiveCoachPermission(link, 'viewRawLogs');
};
