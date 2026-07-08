import type { PlannedWorkout } from '../domain/types';

export const seedTrainingWorkouts: PlannedWorkout[] = [
  {
    id: 'sunday-run-walk-upper',
    nameHe: 'אימון 1 + אימון 3',
    type: 'mixed',
    dayOfWeek: 0,
    plannedExercises: [],
    notesHe: 'ריצה־הליכה + פק״ל פלג גוף עליון',
  },
  {
    id: 'monday-full-body',
    nameHe: 'אימון 2 — כוח מלא',
    type: 'strength',
    dayOfWeek: 1,
    plannedExercises: [],
  },
  {
    id: 'tuesday-rest',
    nameHe: 'מנוחה / הליכת שחרור',
    type: 'rest',
    dayOfWeek: 2,
    plannedExercises: [],
  },
  {
    id: 'wednesday-intervals-upper',
    nameHe: 'אימון 4 + אימון 3',
    type: 'mixed',
    dayOfWeek: 3,
    plannedExercises: [],
    notesHe: 'ריצת הפוגות + פק״ל פלג גוף עליון',
  },
  {
    id: 'thursday-run-walk-upper',
    nameHe: 'אימון 1 + אימון 3',
    type: 'mixed',
    dayOfWeek: 4,
    plannedExercises: [],
  },
  {
    id: 'friday-full-body',
    nameHe: 'אימון 2 — כוח מלא',
    type: 'strength',
    dayOfWeek: 5,
    plannedExercises: [],
  },
  {
    id: 'saturday-rest',
    nameHe: 'שבת שלום',
    type: 'rest',
    dayOfWeek: 6,
    plannedExercises: [],
  },
];
