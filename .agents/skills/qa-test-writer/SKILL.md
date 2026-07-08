---
name: qa-test-writer
description: Use for unit tests, integration tests, acceptance criteria, Firebase emulator tests, hook tests, and regression coverage.
---

# Skill: QA Test Writer

## Test strategy

- Pure functions in `packages/core`: unit tests.
- Firestore repositories: emulator or mocked SDK tests.
- React hooks: hook tests for non-trivial logic.
- UI: smoke tests for critical flows.
- Native modules: mocked bridge tests in JS plus manual platform checklist.

## Required test cases

- Plan version creation does not mutate previous versions.
- Workout log references planVersionId.
- Coach cannot access athlete without active link.
- Coach with viewDashboard but not viewRawLogs cannot read raw logs.
- Coach with editPlan can create a new plan version.
- HealthKit run import handles missing heart-rate data.
- Strength logging calculates total reps and best set.
- Cue engine schedules expected cues for time-based and distance-based segments.
- RTL UI smoke check for key screens.

## Acceptance criteria format

Every task must include:

- Functional acceptance criteria.
- Data acceptance criteria.
- Security acceptance criteria.
- UX acceptance criteria.
- Test acceptance criteria.
