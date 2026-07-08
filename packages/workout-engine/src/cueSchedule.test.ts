import { describe, expect, it } from 'vitest';

import type { RunSegment } from '@fitness/core';
import { buildTimeBasedCueSchedule } from './cueSchedule';

describe('buildTimeBasedCueSchedule', () => {
  it('schedules enabled segment and time cues', () => {
    const segments: RunSegment[] = [
      {
        id: 'warmup',
        order: 1,
        type: 'warmup',
        targetDurationSeconds: 120,
        cues: [
          {
            id: 'start',
            trigger: { type: 'segment_start' },
            cueType: 'voice',
            textHe: 'התחל חימום',
            enabled: true,
          },
          {
            id: 'before-end',
            trigger: { type: 'time_before_end', seconds: 30 },
            cueType: 'beep',
            enabled: true,
          },
          {
            id: 'disabled',
            trigger: { type: 'segment_end' },
            cueType: 'double_beep',
            enabled: false,
          },
        ],
      },
      {
        id: 'run',
        order: 2,
        type: 'run',
        targetDurationSeconds: 60,
        cues: [
          {
            id: 'run-end',
            trigger: { type: 'segment_end' },
            cueType: 'double_beep',
            enabled: true,
          },
        ],
      },
    ];

    expect(buildTimeBasedCueSchedule(segments).map((item) => [item.segmentId, item.cue.id, item.scheduledAtSecondsFromWorkoutStart])).toEqual([
      ['warmup', 'start', 0],
      ['warmup', 'before-end', 90],
      ['run', 'run-end', 180],
    ]);
  });
});
