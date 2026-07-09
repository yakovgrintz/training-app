'use client';

import { useState } from 'react';
import { revokeCoachAthleteLink, updateCoachAthletePermissions, type CoachAthleteLink, type PermissionSet } from '@fitness/core';

const nowIso = () => new Date().toISOString();

const initialLink: CoachAthleteLink = {
  id: 'coach-demo_athlete-seed',
  coachId: 'coach-demo',
  athleteId: 'athlete-seed',
  status: 'pending',
  permissions: {
    viewDashboard: true,
    viewRawLogs: false,
    editPlan: false,
    addExercises: false,
    comment: true,
  },
  createdAt: '2026-07-08T00:00:00.000Z',
  updatedAt: '2026-07-08T00:00:00.000Z',
};

export const useSharingScreen = () => {
  const [coachEmail, setCoachEmail] = useState('');
  const [link, setLink] = useState<CoachAthleteLink>(initialLink);

  const invite = () => {
    setLink((current) => ({ ...current, status: 'pending', updatedAt: nowIso() }));
  };

  const approve = () => {
    setLink((current) => ({ ...current, status: 'active', updatedAt: nowIso() }));
  };

  const revoke = () => {
    setLink((current) => revokeCoachAthleteLink(current, nowIso()));
  };

  const togglePermission = (permissionName: Extract<keyof PermissionSet, 'viewDashboard' | 'viewRawLogs' | 'editPlan'>) => {
    setLink((current) => {
      return updateCoachAthletePermissions({
        link: current,
        updatedAt: nowIso(),
        permissions: {
          ...current.permissions,
          [permissionName]: !current.permissions[permissionName],
        },
      });
    });
  };

  return {
    coachEmail,
    link,
    setCoachEmail,
    invite,
    approve,
    revoke,
    togglePermission,
  };
};
