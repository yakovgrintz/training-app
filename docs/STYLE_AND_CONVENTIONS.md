# Style and Conventions

## General

- TypeScript strict mode.
- No `any`.
- No Redux.
- Jotai only for client shared state.
- Firebase only through repositories.
- Hebrew RTL UI from day one.

## Functions

Use arrow const style:

```ts
export const calculateTotalReps = (sets: ExerciseSetLog[]) => {
  return sets.reduce((sum, set) => sum + (set.actualReps ?? 0), 0);
};
```

Avoid function declarations.

## React components

Use:

```tsx
export const WorkoutCard = () => {
  const s = useWorkoutCard();

  return <View style={styles.root}>{/* ... */}</View>;
};
```

The hook return variable can be `s` for screen/component state when it improves brevity:

```tsx
const s = useTodayScreen();
```

## Component folder convention

```txt
ComponentName/
  ComponentName.tsx
  useComponentName.ts
  ComponentName.styles.ts
  ComponentName.types.ts
  index.ts
```

## Hooks

Hooks own:

- Data loading.
- Derived UI state.
- Event handlers.
- Calling repositories/services.

Hooks must not contain pure business calculations if those calculations can live in `packages/core`.

## Styles

- External file only.
- No big inline style objects.
- Use semantic names: `root`, `title`, `primaryAction`, `metaRow`.
- Support RTL.

## Atoms

- Store atoms in `*.atoms.ts`.
- Atoms are for UI state, not server data truth.
- Example: selected dashboard filters, selected plan editor workout.

## Naming

- Domain types: English.
- UI text: Hebrew.
- File/folder names: English.
- Hebrew strings should be centralized where practical.

## Error handling

- User-facing errors in Hebrew.
- Developer logs in English.
- Never swallow errors silently.

## Imports

Prefer absolute package imports once configured:

```ts
import { calculateWorkoutMetrics } from '@fitness/core';
```

## Commit style

Small commits:

- `feat(core): add workout log types`
- `feat(web): add plan editor shell`
- `test(core): cover strength metrics`
- `fix(firebase): enforce coach edit permissions`
