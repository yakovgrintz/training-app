# Testing Strategy

## Test layers

### Unit tests

For `packages/core`:

- Metrics.
- Plan version helpers.
- Seed plan validators.
- Cue schedule generation.

### Repository tests

For `packages/firebase`:

- Path builders.
- Repository input validation.
- Firestore emulator behavior where feasible.

### Security rule tests

Must cover:

- Athlete owns data.
- Coach cannot access unlinked athlete.
- Coach with dashboard permission can read dashboard docs.
- Coach without raw log permission cannot read raw logs.
- Coach with edit permission can create plan version.
- Old plan versions are immutable.

### UI tests

- Login screen smoke.
- Today screen smoke.
- Workout editor save flow.
- Strength log form.
- Dashboard empty states.

### Native/manual platform checks

- iOS HealthKit permission request.
- Import run with distance/duration.
- Import run with heart rate.
- Import run without heart rate.
- Audio cues while screen is locked, subject to platform limitations.

## Required acceptance phrase

Every PR/task summary should answer:

- What changed?
- How was it tested?
- What is not implemented yet?
- What is the next task?
