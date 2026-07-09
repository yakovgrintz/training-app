import { useMemo, useState } from 'react';

import type { ExerciseSetLog, PlannedWorkout, WorkoutSurvey } from '@fitness/core';
import { buildStrengthWorkoutLog, seedPlanVersion, seedTrainingPlan, type BuildStrengthWorkoutLogInput } from '@fitness/core';
import { buildCuePreview, buildStrengthRestCueSchedule } from '@fitness/workout-engine';

const getInitialWorkout = (): PlannedWorkout => {
  const workout = seedPlanVersion.workouts.find((item) => item.type === 'strength' || item.type === 'mixed') ?? seedPlanVersion.workouts[0];

  if (!workout) {
    throw new Error('Seed plan must include at least one workout.');
  }

  return workout;
};

const initialWorkout = getInitialWorkout();
const initialExercise = initialWorkout.plannedExercises[0];

const createSet = (setNumber: number): ExerciseSetLog => {
  const set: ExerciseSetLog = { setNumber };

  if (initialExercise?.targetRepsMax !== undefined) {
    set.targetReps = initialExercise.targetRepsMax;
  }

  return set;
};

export const useStrengthLoggingScreen = () => {
  const [sets, setSets] = useState<ExerciseSetLog[]>([createSet(1)]);
  const [difficulty, setDifficulty] = useState<number | null>(null);
  const [notesHe, setNotesHe] = useState('');
  const [lastSaveState, setLastSaveState] = useState<string | null>(null);

  const addSet = () => {
    setSets((current) => [...current, createSet(current.length + 1)]);
  };

  const removeSet = (setNumber: number) => {
    setSets((current) => current.filter((set) => set.setNumber !== setNumber).map((set, index) => ({ ...set, setNumber: index + 1 })));
  };

  const updateSet = (setNumber: number, patch: Partial<ExerciseSetLog>) => {
    setSets((current) => current.map((set) => (set.setNumber === setNumber ? { ...set, ...patch } : set)));
  };

  const survey: WorkoutSurvey | undefined = (() => {
    if (difficulty === null) {
      return undefined;
    }

    const value: WorkoutSurvey = {
      difficulty1to10: difficulty,
      painLocation: 'none',
    };

    if (notesHe.trim().length > 0) {
      value.notesHe = notesHe;
    }

    return value;
  })();

  const restCuePreviews = useMemo(() => {
    if (!initialExercise) {
      return [];
    }

    return buildStrengthRestCueSchedule({ plannedExercise: initialExercise, setNumber: sets.length }).map((cue) => buildCuePreview(cue.cue));
  }, [sets.length]);

  const buildLog = (status: 'completed' | 'skipped') => {
    const input: BuildStrengthWorkoutLogInput = {
      id: `local-log-${Date.now()}`,
      athleteId: seedTrainingPlan.athleteId,
      planId: seedTrainingPlan.id,
      planVersionId: seedPlanVersion.id,
      plannedWorkout: initialWorkout,
      date: new Date().toISOString().slice(0, 10),
      status,
      exercises: initialExercise ? [{ plannedExercise: initialExercise, sets }] : [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (survey) {
      input.survey = survey;
    }

    return buildStrengthWorkoutLog(input);
  };

  const saveCompleted = () => {
    const result = buildLog('completed');
    setLastSaveState(result.ok ? 'completed' : result.errors.join(','));
  };

  const saveSkipped = () => {
    const result = buildLog('skipped');
    setLastSaveState(result.ok ? 'skipped' : result.errors.join(','));
  };

  return {
    workout: initialWorkout,
    exercise: initialExercise,
    sets,
    difficulty,
    notesHe,
    restCuePreviews,
    lastSaveState,
    addSet,
    removeSet,
    updateSet,
    setDifficulty,
    setNotesHe,
    saveCompleted,
    saveSkipped,
  };
};
