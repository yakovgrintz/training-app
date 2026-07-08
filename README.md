# Hebrew Fitness Training Platform — Codex Starter Pack

This repository is a **Codex-ready specification pack** for building a Hebrew RTL fitness training platform.

The product is not an auto-coach. It is a system for:

- Editing training plans from the web.
- Letting both the athlete and the coach/מדא״גית edit workouts and add exercises.
- Running guided mobile workouts with full control over audio cues/beeps.
- Logging actual sets, reps, duration, RPE, failure, pain, and notes after every exercise.
- Importing running workout data from Apple Health / HealthKit, including average heart rate when available.
- Displaying authenticated desktop dashboards for the athlete and coach.
- Supporting future Android through an abstraction layer for Health Connect and native tracking.

## Product baseline

The first seed plan is based on the user's current military fitness plan:

- Goal: 3000m in 13:00.
- Goal: 300m in 50s.
- Goal: bench press 70kg x 6.
- Goal: weighted pull-up +15kg x 6.
- Goal: squat +60kg x 6.
- Weekly structure:
  - Sunday: run-walk + upper-body circuit.
  - Monday: full-body strength.
  - Tuesday: rest / recovery walk.
  - Wednesday: interval run + upper-body circuit.
  - Thursday: run-walk + upper-body circuit.
  - Friday: full-body strength.
  - Saturday: rest.

## How to use this with Codex

1. Put these files in a new Git repository.
2. Start Codex from the repository root.
3. Ask Codex to read `AGENTS.md`, `docs/PRD.md`, `docs/ARCHITECTURE.md`, and `tasks/00-project-bootstrap.md`.
4. Implement one task at a time.
5. Keep implementation small, tested, and committed after each task.

Suggested first prompt:

```text
Read AGENTS.md, docs/PRD.md, docs/ARCHITECTURE.md, docs/DATA_MODEL.md, and tasks/00-project-bootstrap.md.
Implement task 00 only. Do not start later tasks. Follow all style rules exactly.
```

## Tech direction

- Monorepo.
- React Native + TypeScript for mobile.
- Next.js + TypeScript for web dashboard.
- Firebase Auth + Firestore.
- Firestore security rules from day one.
- Jotai only for client shared UI state. No Redux.
- Shared business logic in `packages/core`.
- Firebase access only through repository modules.
- Native modules for HealthKit, guided run audio/location engine, and later Android Health Connect.

## Non-negotiables

- Hebrew RTL UI from day one.
- Components are thin. Logic lives in hooks.
- Styles live in external style files.
- Use `const X = () => {}` style for functions/components/hooks.
- No `any`.
- No Firebase calls directly inside UI components.
- Do not implement automatic progression recommendations. Humans edit plans.
