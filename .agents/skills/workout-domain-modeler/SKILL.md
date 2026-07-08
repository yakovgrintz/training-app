---
name: workout-domain-modeler
description: Use for modeling workouts, exercise library, plan versions, logs, cue definitions, surveys, tests, running segments, and metrics.
---

# Skill: Workout Domain Modeler

## Product truth

- The system records and displays data.
- The system does not decide progression automatically.
- Plan updates are manual edits by athlete or coach.
- Every workout log must reference the plan version used at the time.

## Core entities

- User
- AthleteProfile
- CoachAthleteLink
- Exercise
- TrainingPlan
- PlanVersion
- PlannedWorkout
- PlannedExercise
- Cue
- WorkoutLog
- ExerciseLog
- ExerciseSetLog
- RunMetrics
- RunSegment
- WorkoutSurvey
- TestSurvey

## Modeling rules

- Keep planned and actual data separate.
- Planned workouts can include strength, run, mixed, rest, or test.
- Actual logs can be manual, guided_run, healthkit_import, or mixed.
- Cues are data, not hardcoded logic.
- Exercise library supports built-in and custom exercises.

## Cue triggers

Support:

- segment_start
- segment_end
- time_before_end
- distance_before_end
- rest_start
- rest_end
- manual_next_set

## Metrics

Calculate:

- Completion rate.
- Total reps.
- Best set.
- Volume when load is present.
- Running duration/distance/pace.
- Avg/max heart rate when samples exist.
- Pain frequency.
- RPE trend.

Do not generate automatic progression recommendations.
