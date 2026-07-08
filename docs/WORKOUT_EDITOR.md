# Web Workout Editor

## Purpose

Allow the athlete and authorized coach/מדא״גית to edit workouts from the web dashboard.

## Core behavior

- Editing creates a new plan version.
- Previous versions are immutable.
- Logs remain tied to the plan version used at the time of performance.
- Both athlete and coach can edit if permissions allow.
- The app never changes the plan automatically.

## Editor features

### Plan-level

- Plan name.
- Active version.
- Version history.
- Save new version.
- Change reason.

### Workout-level

- Add workout.
- Edit workout.
- Delete/deactivate workout.
- Assign day of week.
- Workout type: strength, run, mixed, rest, test.
- Notes.

### Exercise-level

- Add exercise from library.
- Create custom exercise.
- Set target sets.
- Set target reps min/max.
- Set duration.
- Set distance.
- Set rest.
- Add instructions.
- Add cues.

### Cue editor

- Choose trigger.
- Choose cue type.
- Add Hebrew voice text.
- Enable/disable.
- Preview cue where possible.

## UX requirements

- Hebrew RTL.
- Desktop-first but responsive.
- Clear unsaved-changes warning.
- Before save, show version summary:
  - What changed.
  - Who is saving.
  - Reason text.

## Acceptance criteria

- Coach with `editPlan` can create a new version.
- Coach without `editPlan` cannot access save action.
- Athlete can edit own plan.
- Old version remains readable.
- New version becomes active only after explicit save.
