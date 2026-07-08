import { describe, expect, it } from 'vitest';

import { calculateAvgPaceSecPerKm, calculateHeartRateSummary } from './runMetrics';

describe('run metrics', () => {
  it('calculates average pace in seconds per kilometer', () => {
    expect(calculateAvgPaceSecPerKm(780, 3000)).toBe(260);
  });

  it('returns undefined pace for invalid input', () => {
    expect(calculateAvgPaceSecPerKm(0, 3000)).toBeUndefined();
    expect(calculateAvgPaceSecPerKm(780, 0)).toBeUndefined();
  });

  it('summarizes heart-rate samples', () => {
    expect(
      calculateHeartRateSummary([
        { bpm: 140, timestamp: '2026-07-08T08:00:00.000Z' },
        { bpm: 150, timestamp: '2026-07-08T08:01:00.000Z' },
        { bpm: 170, timestamp: '2026-07-08T08:02:00.000Z' },
      ]),
    ).toEqual({
      avgHeartRateBpm: 153,
      maxHeartRateBpm: 170,
      heartRateSampleCount: 3,
    });
  });

  it('handles missing heart-rate data', () => {
    expect(calculateHeartRateSummary([])).toEqual({ heartRateSampleCount: 0 });
  });
});
