export type HeartRateSample = {
  bpm: number;
  timestamp: string;
};

export const calculateAvgPaceSecPerKm = (durationSeconds: number, distanceMeters: number) => {
  if (durationSeconds <= 0 || distanceMeters <= 0) {
    return undefined;
  }

  return durationSeconds / (distanceMeters / 1000);
};

export const calculateHeartRateSummary = (samples: HeartRateSample[]) => {
  if (samples.length === 0) {
    return {
      avgHeartRateBpm: undefined,
      maxHeartRateBpm: undefined,
      heartRateSampleCount: 0,
    };
  }

  const total = samples.reduce((sum, sample) => sum + sample.bpm, 0);
  const max = samples.reduce((currentMax, sample) => Math.max(currentMax, sample.bpm), 0);

  return {
    avgHeartRateBpm: Math.round(total / samples.length),
    maxHeartRateBpm: max,
    heartRateSampleCount: samples.length,
  };
};
