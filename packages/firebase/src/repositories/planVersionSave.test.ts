import { describe, expect, it, vi } from 'vitest';

import type { AuditLog, PlanVersion } from '@fitness/core';
import { createFirestoreRepositories } from './firestoreRepositories';

type BatchWrite = {
  type: 'set' | 'update';
  path: string;
  value: unknown;
};

const writes: BatchWrite[] = [];

vi.mock('firebase/firestore', () => {
  return {
    doc: (_db: unknown, path: string) => ({ path }),
    writeBatch: () => ({
      set: (ref: { path: string }, value: unknown) => writes.push({ type: 'set', path: ref.path, value }),
      update: (ref: { path: string }, value: unknown) => writes.push({ type: 'update', path: ref.path, value }),
      commit: vi.fn().mockResolvedValue(undefined),
    }),
    collection: vi.fn(),
    getDoc: vi.fn(),
    getDocs: vi.fn(),
    orderBy: vi.fn(),
    query: vi.fn(),
    setDoc: vi.fn(),
    updateDoc: vi.fn(),
    where: vi.fn(),
  };
});

const version: PlanVersion = {
  id: 'version-2',
  planId: 'plan-1',
  athleteId: 'athlete-1',
  versionNumber: 2,
  createdByUserId: 'coach-1',
  createdByRole: 'coach',
  changeReasonHe: 'עדכון עומסים',
  workouts: [],
  createdAt: '2026-07-09T09:00:00.000Z',
};

const auditLog: AuditLog = {
  id: 'audit-1',
  actorUserId: 'coach-1',
  actorRole: 'coach',
  action: 'plan_version_created',
  targetType: 'trainingPlan',
  targetId: 'plan-1',
  athleteId: 'athlete-1',
  metadata: {
    planVersionId: 'version-2',
    changeReasonHe: 'עדכון עומסים',
  },
  createdAt: '2026-07-09T09:00:00.000Z',
};

describe('plan version repository batch save', () => {
  it('creates version, updates active plan, and stores audit metadata', async () => {
    writes.length = 0;
    const repositories = createFirestoreRepositories({} as never);

    await repositories.planVersions.saveNewActiveVersion({
      planId: 'plan-1',
      version,
      updatedAt: '2026-07-09T09:00:00.000Z',
      auditLog,
    });

    expect(writes).toEqual([
      { type: 'set', path: 'trainingPlans/plan-1/versions/version-2', value: version },
      {
        type: 'update',
        path: 'trainingPlans/plan-1',
        value: {
          activeVersionId: 'version-2',
          updatedAt: '2026-07-09T09:00:00.000Z',
        },
      },
      { type: 'set', path: 'auditLogs/audit-1', value: auditLog },
    ]);
  });
});
