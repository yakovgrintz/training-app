import { describe, expect, it } from 'vitest';

import type { Exercise, PlannedWorkout } from '@fitness/core';
import { addCueToPlannedExercise, addExerciseToWorkout, getPlanEditorSaveCommand, updateWorkout } from './planEditor.helpers';

const workout: PlannedWorkout = {
  id: 'workout-1',
  nameHe: 'כוח',
  type: 'strength',
  dayOfWeek: 0,
  plannedExercises: [],
};

const exercise: Exercise = {
  id: 'push-up',
  isBuiltIn: true,
  nameHe: 'שכיבות סמיכה',
  category: 'push',
  measurementType: 'reps',
  createdAt: '2026-07-09T08:00:00.000Z',
  updatedAt: '2026-07-09T08:00:00.000Z',
};

describe('plan editor helpers', () => {
  it('disables save for read-only users and missing change reason', () => {
    expect(getPlanEditorSaveCommand({ permission: { isOwner: false, canEditPlan: false }, changeReasonHe: 'עדכון' }).canSave).toBe(false);
    expect(getPlanEditorSaveCommand({ permission: { isOwner: true, canEditPlan: false }, changeReasonHe: ' ' }).canSave).toBe(false);
    expect(getPlanEditorSaveCommand({ permission: { isOwner: false, canEditPlan: true }, changeReasonHe: 'עדכון' }).canSave).toBe(true);
  });

  it('applies workout edits without mutating original list', () => {
    const next = updateWorkout([workout], 'workout-1', { nameHe: 'כוח מלא' });

    expect(next[0]?.nameHe).toBe('כוח מלא');
    expect(workout.nameHe).toBe('כוח');
  });

  it('adds exercise and cue to a workout draft', () => {
    const withExercise = addExerciseToWorkout([workout], 'workout-1', exercise);
    const plannedExerciseId = withExercise[0]?.plannedExercises[0]?.id ?? '';
    const withCue = addCueToPlannedExercise(withExercise, 'workout-1', plannedExerciseId, {
      id: 'cue-1',
      trigger: { type: 'rest_start' },
      cueType: 'voice',
      textHe: 'התחל מנוחה',
      enabled: true,
    });

    expect(withCue[0]?.plannedExercises[0]?.nameHeSnapshot).toBe('שכיבות סמיכה');
    expect(withCue[0]?.plannedExercises[0]?.cues?.[0]?.id).toBe('cue-1');
  });
});
