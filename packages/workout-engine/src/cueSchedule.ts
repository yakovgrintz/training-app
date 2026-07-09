import type { Cue, PlannedExercise, RunSegment } from '@fitness/core';

export type ScheduledCue = {
  segmentId: string;
  cue: Cue;
  scheduledAtSecondsFromWorkoutStart?: number;
  triggerLabel: 'segment_start' | 'segment_end' | 'time_before_end' | 'distance_before_end' | 'rest_start' | 'rest_end' | 'manual_next_set';
  distanceBeforeEndMeters?: number;
};

export type CuePreview = {
  cueId: string;
  cueType: Cue['cueType'];
  labelHe: string;
};

export type StrengthRestCueScheduleInput = {
  plannedExercise: PlannedExercise;
  setNumber: number;
};

const cueTypeLabels: Record<Cue['cueType'], string> = {
  beep: 'ביפ',
  double_beep: 'ביפ כפול',
  long_beep: 'ביפ ארוך',
  voice: 'הקראה',
};

export const buildCuePreview = (cue: Cue): CuePreview => {
  return {
    cueId: cue.id,
    cueType: cue.cueType,
    labelHe: cue.cueType === 'voice' && cue.textHe ? cue.textHe : cueTypeLabels[cue.cueType],
  };
};

export const buildTimeBasedCueSchedule = (segments: RunSegment[]): ScheduledCue[] => {
  let elapsedSeconds = 0;
  const scheduled: ScheduledCue[] = [];

  segments.forEach((segment) => {
    segment.cues
      .filter((cue) => cue.enabled)
      .forEach((cue) => {
        if (cue.trigger.type === 'segment_start') {
          scheduled.push({ segmentId: segment.id, cue, scheduledAtSecondsFromWorkoutStart: elapsedSeconds, triggerLabel: 'segment_start' });
        }

        if (cue.trigger.type === 'time_before_end' && segment.targetDurationSeconds) {
          scheduled.push({
            segmentId: segment.id,
            cue,
            scheduledAtSecondsFromWorkoutStart: elapsedSeconds + Math.max(segment.targetDurationSeconds - cue.trigger.seconds, 0),
            triggerLabel: 'time_before_end',
          });
        }

        if (cue.trigger.type === 'segment_end' && segment.targetDurationSeconds) {
          scheduled.push({
            segmentId: segment.id,
            cue,
            scheduledAtSecondsFromWorkoutStart: elapsedSeconds + segment.targetDurationSeconds,
            triggerLabel: 'segment_end',
          });
        }

        if (cue.trigger.type === 'distance_before_end') {
          scheduled.push({
            segmentId: segment.id,
            cue,
            triggerLabel: 'distance_before_end',
            distanceBeforeEndMeters: cue.trigger.meters,
          });
        }
      });

    elapsedSeconds += segment.targetDurationSeconds ?? 0;
  });

  return scheduled;
};

export const buildStrengthRestCueSchedule = (input: StrengthRestCueScheduleInput): ScheduledCue[] => {
  const restSeconds = input.plannedExercise.restSeconds ?? 0;
  const scheduled: ScheduledCue[] = [];

  (input.plannedExercise.cues ?? [])
    .filter((cue) => cue.enabled)
    .forEach((cue) => {
      if (cue.trigger.type === 'rest_start') {
        scheduled.push({
          segmentId: `${input.plannedExercise.id}:set-${input.setNumber}:rest`,
          cue,
          scheduledAtSecondsFromWorkoutStart: 0,
          triggerLabel: 'rest_start',
        });
      }

      if (cue.trigger.type === 'time_before_end' && restSeconds > 0) {
        scheduled.push({
          segmentId: `${input.plannedExercise.id}:set-${input.setNumber}:rest`,
          cue,
          scheduledAtSecondsFromWorkoutStart: Math.max(restSeconds - cue.trigger.seconds, 0),
          triggerLabel: 'time_before_end',
        });
      }

      if (cue.trigger.type === 'rest_end' && restSeconds > 0) {
        scheduled.push({
          segmentId: `${input.plannedExercise.id}:set-${input.setNumber}:rest`,
          cue,
          scheduledAtSecondsFromWorkoutStart: restSeconds,
          triggerLabel: 'rest_end',
        });
      }

      if (cue.trigger.type === 'manual_next_set') {
        scheduled.push({
          segmentId: `${input.plannedExercise.id}:set-${input.setNumber}:manual`,
          cue,
          triggerLabel: 'manual_next_set',
        });
      }
    });

  return scheduled;
};
