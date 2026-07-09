import type { CoachAthleteLink, PermissionSet } from '../domain/types';

export type PermissionUpdateInput = {
  link: CoachAthleteLink;
  permissions: PermissionSet;
  updatedAt: string;
};

export const revokeCoachAthleteLink = (link: CoachAthleteLink, updatedAt: string): CoachAthleteLink => {
  return {
    ...link,
    status: 'revoked',
    updatedAt,
  };
};

export const updateCoachAthletePermissions = (input: PermissionUpdateInput): CoachAthleteLink => {
  return {
    ...input.link,
    permissions: input.permissions,
    updatedAt: input.updatedAt,
  };
};
