import { describe, expect, it } from 'vitest';

import { calculateBestSetReps, calculateCompletionRate, calculateStrengthSummary, calculateTotalReps, calculateVolumeKg } from './strengthMetrics';

describe('strength metrics', () => {
  it('calculates total reps and best set', () => {
    const sets = [
      { setNumber: 1, actualReps: 8 },
      { setNumber: 2, actualReps: 12 },
      { setNumber: 3 },
    ];

    expect(calculateTotalReps(sets)).toBe(20);
    expect(calculateBestSetReps(sets)).toBe(12);
  });

  it('calculates volume when load exists', () => {
    const sets = [
      { setNumber: 1, actualReps: 6, loadKg: 70 },
      { setNumber: 2, actualReps: 5, loadKg: 70 },
    ];

    expect(calculateVolumeKg(sets)).toBe(770);
  });

  it('omits zero-value summary fields', () => {
    expect(calculateStrengthSummary([{ setNumber: 1 }])).toEqual({});
  });

  it('calculates bounded completion rate', () => {
    expect(calculateCompletionRate(3, 4)).toBe(0.75);
    expect(calculateCompletionRate(5, 4)).toBe(1);
    expect(calculateCompletionRate(1, 0)).toBeUndefined();
  });
});
