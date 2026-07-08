# AGENTS.md — Repository Guidance for Codex

## Mission

Build a Hebrew RTL fitness training platform with:

- Mobile app for guided workouts, logging, surveys, and HealthKit import.
- Web dashboard for athlete/coach authentication, plan editing, dashboards, and coach-athlete sharing.
- Firebase Auth + Firestore as shared backend.
- Shared TypeScript domain logic.

This project is based on a military training plan but must be architected cleanly enough for future commercial use.

## Product truth

The app **does not automatically recommend progression** or decide when to increase training level.
It only records data, visualizes it, and lets authorized humans edit plans.

Plan editors:

- Athlete can edit own workouts.
- Coach/מדא״גית can edit workouts only when granted permission.
- Admin can manage commercial/organization-level permissions later.

## Required implementation style

### TypeScript

- Use strict TypeScript.
- Never use `any`.
- Prefer discriminated unions over loose string fields.
- Use `unknown` with narrowing when needed.
- Prefer `type` for domain models, `interface` only when extension is intended.

### Function and component style

Use arrow functions assigned to const.

Good:

```ts
export const WorkoutCard = () => {
  return <View />;
};

export const useWorkoutCard = () => {
  return { isLoading: false };
};
```

Avoid:

```ts
export function WorkoutCard() {}
function useWorkoutCard() {}
```

### Component architecture

Every non-trivial component must have separate files:

```txt
WorkoutCard/
  WorkoutCard.tsx          // thin view only
  useWorkoutCard.ts        // state, effects, handlers, derived logic
  WorkoutCard.styles.ts    // styles only
  WorkoutCard.types.ts     // local props/types if needed
  index.ts
```

Rules:

- UI components must not call Firebase directly.
- UI components must not contain business calculations.
- UI components may receive data and call handlers from hooks.
- Hooks may call repositories/services.
- Reusable pure calculations must live in `packages/core`.

### State management

- Do not use Redux.
- Use Jotai for shared client UI state only.
- Keep atoms in external `*.atoms.ts` files.
- Do not use Jotai as a database cache replacement.
- Server/backend data must flow through repositories and query hooks.

Example:

```ts
// workoutEditor.atoms.ts
export const selectedWorkoutIdAtom = atom<string | null>(null);
```

### Styling

- Styles must be in external files.
- Mobile: use React Native `StyleSheet.create` or a consistent styling solution selected during bootstrap.
- Web: use CSS modules or Tailwind, but keep style decisions consistent.
- Do not inline style objects except tiny dynamic values that cannot reasonably be externalized.
- Hebrew RTL must be handled from day one.
- Text must be in Hebrew for user-facing screens.

### Firebase boundaries

- Firebase SDK imports are allowed only in `packages/firebase` and app bootstrap files.
- Firestore paths must be centralized.
- Security-sensitive permission checks must exist both:
  - in Firestore Security Rules; and
  - in server/client repository guard logic where useful for UX.

### Testing

- Every pure function in `packages/core` needs unit tests.
- Firestore repository behavior should be tested with Firebase Emulator when practical.
- UI logic hooks should have tests when non-trivial.
- Add acceptance criteria to every task.

### Product behavior

- The system must support plan versioning.
- Editing a plan must never mutate historical logs.
- A workout log stores the plan version it was performed against.
- HealthKit heart-rate data is optional. If absent, show a clear Hebrew message: `לא נמצא מקור דופק לאימון הזה`.
- Do not imply medical advice. Use training-data language only.

## Hebrew UX rules

- App language: Hebrew.
- Layout direction: RTL.
- Use short military-friendly wording where appropriate, but avoid aggressive/marketing language.
- Buttons should be direct:
  - `התחל אימון`
  - `סיימתי סט`
  - `שמור אימון`
  - `ייבא ריצה`
  - `ערוך תכנית`
- Error messages should be calm and practical.

## Codex workflow

When the user asks for a large feature or refactor:

1. Read `.agents/PLANS.md`.
2. Create or update an ExecPlan under `docs/execplans/`.
3. Implement milestone by milestone.
4. Do not jump ahead to unrelated work.
5. Run relevant checks.
6. Summarize changed files, tests, and next task.

## Skills

Repository skills are under `.agents/skills`. Use them when relevant:

- `$ui-designer` for Hebrew RTL UX and design-system work.
- `$mobile-native-architect` for React Native + native-module tasks.
- `$firebase-security-architect` for Auth, Firestore rules, roles, and sharing.
- `$workout-domain-modeler` for plans, logs, exercises, cues, surveys, and metrics.
- `$dashboard-analytics-designer` for web dashboards and charts.
- `$qa-test-writer` for tests and acceptance checks.
