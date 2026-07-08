# Workout Engine and Cue System

## Product requirement

The user runs with the iPhone in a pocket and wants full control over beeps/cues.
The engine must support running and strength workouts.

## Do not rely on WorkoutKit

WorkoutKit is not the primary solution because the user has no Apple Watch and wants cue control from the iPhone.
Use an internal workout engine plus native platform services.

## Types of cues

- beep
- double_beep
- long_beep
- voice Hebrew phrase

## Cue triggers

- Segment start.
- Segment end.
- Time before segment end.
- Distance before segment end.
- Rest start.
- Rest end.
- Manual next-set event.

## Running use cases

### Run-walk

Example:

- Warmup 10 minutes.
- Repeat 5:
  - Run 2 minutes.
  - Walk 2 minutes.
- Complete total distance by walking.
- Cooldown.

Cue examples:

- `התחל ריצה`
- `עבור להליכה`
- `עוד 30 שניות`
- `סיימת את האימון`

### Intervals

Example:

- Warmup 10 minutes.
- Repeat 4-5:
  - Run 300m.
  - Rest 60-120s.
- Cooldown.

Cue examples:

- Start segment beep.
- 100m remaining beep.
- End segment double beep.
- Rest countdown voice.

## Strength use cases

Cues can help with:

- Rest management.
- Circuit transitions.
- Timed exercises.
- Tempo.
- Eccentric countdowns.
- Set start/end workflow.

Examples:

- `התחל סט`
- `סיימת סט, התחל מנוחה`
- `עוד 30 שניות למנוחה`
- `סט הבא`
- `ירידה: 5, 4, 3, 2, 1`

## Architecture

Shared planning logic:

```txt
packages/workout-engine
```

Native execution:

```txt
iOS Swift module
Future Android Kotlin module
```

The JS side creates a `WorkoutExecutionPlan`.
The native side executes timing/audio/location-sensitive behavior.

## Acceptance criteria

- Cue definitions are data-driven.
- Web editor can edit cues.
- Mobile workout player can render cues.
- iOS native module can play basic cues.
- Strength rest timer can use cues.
- Running segments can use time-based cues first.
- Distance-based cues are added after location tracking is implemented.
