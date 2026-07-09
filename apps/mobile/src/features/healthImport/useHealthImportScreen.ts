import { useState } from 'react';

import {
  buildImportedRunWorkoutLog,
  createMockHealthProvider,
  hasHeartRateSource,
  seedPlanVersion,
  seedTrainingPlan,
  type HealthProvider,
  type ImportedRunCandidate,
  type WorkoutLog,
} from '@fitness/core';

import { healthImportCopy } from './HealthImport.copy';

const mockProvider = createMockHealthProvider([
  {
    id: 'mock-run-1',
    titleHe: healthImportCopy.sampleRunTitle,
    platform: 'ios_healthkit',
    externalWorkoutId: 'mock-healthkit-run-1',
    startTime: '2026-07-08T05:30:00.000Z',
    endTime: '2026-07-08T06:04:00.000Z',
    durationSeconds: 2040,
    distanceMeters: 5200,
  },
]);

const runWorkout = seedPlanVersion.workouts.find((workout) => workout.type === 'run' || workout.type === 'mixed') ?? seedPlanVersion.workouts[0];

export const useHealthImportScreen = (provider: HealthProvider = mockProvider) => {
  const [runs, setRuns] = useState<ImportedRunCandidate[]>([]);
  const [selectedRun, setSelectedRun] = useState<ImportedRunCandidate | null>(null);
  const [messageHe, setMessageHe] = useState<string | null>(null);
  const [savedLog, setSavedLog] = useState<WorkoutLog | null>(null);

  const requestPermissions = async () => {
    const result = await provider.requestPermissions();
    setMessageHe(result.ok ? null : healthImportCopy.healthReason[result.reason]);
  };

  const loadRecentRuns = async () => {
    const result = await provider.getRecentRunningWorkouts({ limit: 5 });

    if (result.ok) {
      setRuns(result.value);
      setSelectedRun(result.value[0] ?? null);
      setMessageHe(null);
      return;
    }

    setMessageHe(healthImportCopy.healthReason[result.reason]);
  };

  const saveSelectedRun = () => {
    if (!selectedRun || !runWorkout) {
      return;
    }

    const log = buildImportedRunWorkoutLog({
      id: `health-log-${selectedRun.id}`,
      athleteId: seedTrainingPlan.athleteId,
      planId: seedTrainingPlan.id,
      planVersionId: seedPlanVersion.id,
      plannedWorkout: runWorkout,
      importedRun: selectedRun,
      survey: { difficulty1to10: 5, painLocation: 'none' },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    setSavedLog(log);
  };

  return {
    runs,
    selectedRun,
    messageHe,
    savedLog,
    hasHeartRate: selectedRun ? hasHeartRateSource(selectedRun) : false,
    requestPermissions,
    loadRecentRuns,
    saveSelectedRun,
    setSelectedRun,
  };
};
