import type { Cue, RunSegment } from '@fitness/core';

export type ScheduledCue = {
  segmentId: string;
  cue: Cue;
  scheduledAtSecondsFromWorkoutStart?: number;
};

export const buildTimeBasedCueSchedule = (segments: RunSegment[]): ScheduledCue[] => {
  let elapsedSeconds = 0;
  const scheduled: ScheduledCue[] = [];

  segments.forEach((segment) => {
    segment.cues
      .filter((cue) => cue.enabled)
      .forEach((cue) => {
        if (cue.trigger.type === 'segment_start') {
          scheduled.push({ segmentId: segment.id, cue, scheduledAtSecondsFromWorkoutStart: elapsedSeconds });
        }

        if (cue.trigger.type === 'time_before_end' && segment.targetDurationSeconds) {
          scheduled.push({
            segmentId: segment.id,
            cue,
            scheduledAtSecondsFromWorkoutStart: elapsedSeconds + Math.max(segment.targetDurationSeconds - cue.trigger.seconds, 0),
          });
        }

        if (cue.trigger.type === 'segment_end' && segment.targetDurationSeconds) {
          scheduled.push({
            segmentId: segment.id,
            cue,
            scheduledAtSecondsFromWorkoutStart: elapsedSeconds + segment.targetDurationSeconds,
          });
        }
      });

    elapsedSeconds += segment.targetDurationSeconds ?? 0;
  });

  return scheduled;
};
