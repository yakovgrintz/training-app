'use client';

import { useMemo, useState } from 'react';

import type { Exercise } from '@fitness/core';
import { seedExerciseLibrary, seedPlanVersion, seedTrainingPlan } from '@fitness/core';
import { buildCuePreview } from '@fitness/workout-engine';
import { planEditorCopy } from './PlanEditor.copy';
import { addCueToPlannedExercise, addExerciseToWorkout, getPlanEditorSaveCommand, updateWorkout } from './planEditor.helpers';

export const usePlanEditorScreen = () => {
  const [draftWorkouts, setDraftWorkouts] = useState(seedPlanVersion.workouts);
  const [selectedWorkoutId, setSelectedWorkoutId] = useState(seedPlanVersion.workouts[0]?.id ?? null);
  const [changeReasonHe, setChangeReasonHe] = useState('');
  const [canEditPlan] = useState(true);
  const selectedWorkout = draftWorkouts.find((workout) => workout.id === selectedWorkoutId) ?? null;
  const saveCommand = getPlanEditorSaveCommand({ permission: { isOwner: true, canEditPlan }, changeReasonHe });

  const cuePreviews = useMemo(() => {
    return selectedWorkout?.plannedExercises.flatMap((exercise) => (exercise.cues ?? []).map(buildCuePreview)) ?? [];
  }, [selectedWorkout]);

  const renameSelectedWorkout = (nameHe: string) => {
    if (!selectedWorkoutId) {
      return;
    }
    setDraftWorkouts((current) => updateWorkout(current, selectedWorkoutId, { nameHe }));
  };

  const addExercise = (exercise: Exercise) => {
    if (!selectedWorkoutId) {
      return;
    }
    setDraftWorkouts((current) => addExerciseToWorkout(current, selectedWorkoutId, exercise));
  };

  const addRestCueToFirstExercise = () => {
    const firstExercise = selectedWorkout?.plannedExercises[0];

    if (!selectedWorkout || !firstExercise) {
      return;
    }
    setDraftWorkouts((current) =>
      addCueToPlannedExercise(current, selectedWorkout.id, firstExercise.id, {
        id: `cue-${Date.now()}`,
        trigger: { type: 'rest_start' },
        cueType: 'voice',
        textHe: planEditorCopy.defaultRestCueText,
        enabled: true,
      }),
    );
  };

  return {
    plan: seedTrainingPlan,
    versions: [seedPlanVersion],
    selectedWorkout,
    draftWorkouts,
    exerciseLibrary: seedExerciseLibrary,
    selectedWorkoutId,
    changeReasonHe,
    canEditPlan,
    saveCommand,
    cuePreviews,
    setSelectedWorkoutId,
    setChangeReasonHe,
    renameSelectedWorkout,
    addExercise,
    addRestCueToFirstExercise,
  };
};
