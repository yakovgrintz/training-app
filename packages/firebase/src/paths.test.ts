import { describe, expect, it } from 'vitest';

import { firestorePaths } from './paths';

describe('firestorePaths', () => {
  it('centralizes top-level and nested paths', () => {
    expect(firestorePaths.user('user-1')).toBe('users/user-1');
    expect(firestorePaths.coachAthleteLink('coach-1', 'athlete-1')).toBe('coachAthleteLinks/coach-1_athlete-1');
    expect(firestorePaths.planVersion('plan-1', 'version-1')).toBe('trainingPlans/plan-1/versions/version-1');
    expect(firestorePaths.workoutLog('log-1')).toBe('workoutLogs/log-1');
  });
});
