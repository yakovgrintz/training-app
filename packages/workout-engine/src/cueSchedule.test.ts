import { describe, expect, it } from 'vitest';

import type { RunSegment } from '@fitness/core';
import { buildCuePreview, buildStrengthRestCueSchedule, buildTimeBasedCueSchedule } from './cueSchedule';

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

    expect(buildTimeBasedCueSchedule(segments).map((item) => [item.segmentId, item.cue.id, item.scheduledAtSecondsFromWorkoutStart, item.triggerLabel])).toEqual([
      ['warmup', 'start', 0, 'segment_start'],
      ['warmup', 'before-end', 90, 'time_before_end'],
      ['run', 'run-end', 180, 'segment_end'],
    ]);
  });

  it('keeps distance cues as descriptors for later native distance tracking', () => {
    const segments: RunSegment[] = [
      {
        id: 'run-300',
        order: 1,
        type: 'run',
        targetDistanceMeters: 300,
        cues: [
          {
            id: '100-left',
            trigger: { type: 'distance_before_end', meters: 100 },
            cueType: 'beep',
            enabled: true,
          },
        ],
      },
    ];

    expect(buildTimeBasedCueSchedule(segments)).toEqual([
      {
        segmentId: 'run-300',
        cue: segments[0]?.cues[0],
        triggerLabel: 'distance_before_end',
        distanceBeforeEndMeters: 100,
      },
    ]);
  });

  it('schedules strength rest and manual cues', () => {
    const schedule = buildStrengthRestCueSchedule({
      setNumber: 2,
      plannedExercise: {
        id: 'push-up',
        exerciseId: 'push-up',
        nameHeSnapshot: 'שכיבות סמיכה',
        order: 1,
        restSeconds: 90,
        targetTextHe: '10 חזרות',
        cues: [
          { id: 'rest-start', trigger: { type: 'rest_start' }, cueType: 'voice', textHe: 'התחל מנוחה', enabled: true },
          { id: 'rest-ending', trigger: { type: 'time_before_end', seconds: 30 }, cueType: 'beep', enabled: true },
          { id: 'rest-end', trigger: { type: 'rest_end' }, cueType: 'double_beep', enabled: true },
          { id: 'next-set', trigger: { type: 'manual_next_set' }, cueType: 'long_beep', enabled: true },
        ],
      },
    });

    expect(schedule.map((cue) => [cue.cue.id, cue.scheduledAtSecondsFromWorkoutStart, cue.triggerLabel])).toEqual([
      ['rest-start', 0, 'rest_start'],
      ['rest-ending', 60, 'time_before_end'],
      ['rest-end', 90, 'rest_end'],
      ['next-set', undefined, 'manual_next_set'],
    ]);
  });

  it('builds preview labels for cue types', () => {
    expect(buildCuePreview({ id: 'voice', trigger: { type: 'segment_start' }, cueType: 'voice', textHe: 'התחל ריצה', enabled: true })).toEqual({
      cueId: 'voice',
      cueType: 'voice',
      labelHe: 'התחל ריצה',
    });
    expect(buildCuePreview({ id: 'double', trigger: { type: 'segment_end' }, cueType: 'double_beep', enabled: true })).toEqual({
      cueId: 'double',
      cueType: 'double_beep',
      labelHe: 'ביפ כפול',
    });
  });
});
