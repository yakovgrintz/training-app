import type { Exercise, PlanVersion, PlannedExercise, PlannedWorkout, TrainingPlan } from '../domain/types';

const createdAt = '2026-07-08T00:00:00.000Z';

export const seedExerciseLibrary: Exercise[] = [
  {
    id: 'push-up',
    isBuiltIn: true,
    nameHe: 'שכיבות סמיכה',
    category: 'push',
    measurementType: 'reps',
    defaultRestSeconds: 90,
    createdAt,
    updatedAt: createdAt,
  },
  {
    id: 'calf-raise-single-leg',
    isBuiltIn: true,
    nameHe: 'עליות תאומים רגל אחת',
    category: 'legs',
    measurementType: 'reps',
    defaultRestSeconds: 60,
    createdAt,
    updatedAt: createdAt,
  },
  {
    id: 'jackson',
    isBuiltIn: true,
    nameHe: 'ג׳קסונים',
    category: 'core',
    measurementType: 'reps',
    defaultRestSeconds: 60,
    createdAt,
    updatedAt: createdAt,
  },
  {
    id: 'scapular-hang-raise',
    isBuiltIn: true,
    nameHe: 'הרמת שכמות בתלייה',
    category: 'pull',
    measurementType: 'reps',
    defaultRestSeconds: 90,
    createdAt,
    updatedAt: createdAt,
  },
  {
    id: 'dip-scapular-raise',
    isBuiltIn: true,
    nameHe: 'הרמת שכמות על מקבילים',
    category: 'push',
    measurementType: 'reps',
    defaultRestSeconds: 90,
    createdAt,
    updatedAt: createdAt,
  },
  {
    id: 'dip',
    isBuiltIn: true,
    nameHe: 'מקבילים',
    category: 'push',
    measurementType: 'reps',
    defaultRestSeconds: 90,
    createdAt,
    updatedAt: createdAt,
  },
  {
    id: 'australian-pull-up',
    isBuiltIn: true,
    nameHe: 'מתח אוסטרלי',
    category: 'pull',
    measurementType: 'reps',
    defaultRestSeconds: 90,
    createdAt,
    updatedAt: createdAt,
  },
  {
    id: 'wall-squat',
    isBuiltIn: true,
    nameHe: 'סקוואט גב לקיר',
    category: 'legs',
    measurementType: 'time',
    defaultRestSeconds: 90,
    createdAt,
    updatedAt: createdAt,
  },
  {
    id: 'eccentric-pull-up',
    isBuiltIn: true,
    nameHe: 'מתח אקסצנטרי',
    category: 'pull',
    measurementType: 'reps',
    defaultRestSeconds: 120,
    instructionsHe: 'מתחילים מלמעלה ויורדים במשך 5 שניות.',
    createdAt,
    updatedAt: createdAt,
  },
  {
    id: 'plank',
    isBuiltIn: true,
    nameHe: 'פלאנק',
    category: 'core',
    measurementType: 'time',
    defaultRestSeconds: 20,
    createdAt,
    updatedAt: createdAt,
  },
  {
    id: 'run-walk',
    isBuiltIn: true,
    nameHe: 'ריצה־הליכה',
    category: 'run',
    measurementType: 'mixed',
    createdAt,
    updatedAt: createdAt,
  },
  {
    id: 'interval-run-300',
    isBuiltIn: true,
    nameHe: 'ריצת 300 מטר',
    category: 'run',
    measurementType: 'distance',
    createdAt,
    updatedAt: createdAt,
  },
];

const plannedExercise = (
  id: string,
  exerciseId: string,
  nameHeSnapshot: string,
  order: number,
  targetTextHe: string,
  fields: Partial<Pick<PlannedExercise, 'targetSets' | 'targetRepsMin' | 'targetRepsMax' | 'targetDurationSeconds' | 'targetDistanceMeters' | 'restSeconds' | 'notesHe'>> = {},
): PlannedExercise => {
  return {
    id,
    exerciseId,
    nameHeSnapshot,
    order,
    targetTextHe,
    ...fields,
  };
};

export const seedTrainingWorkouts: PlannedWorkout[] = [
  {
    id: 'sunday-run-walk-upper',
    nameHe: 'אימון 1 + אימון 3',
    type: 'mixed',
    dayOfWeek: 0,
    plannedExercises: [
      plannedExercise('sunday-run-walk', 'run-walk', 'ריצה־הליכה', 1, '5 סבבים: 2 דקות ריצה, 2 דקות הליכה, השלמה ל־6000 מ׳', {
        targetDistanceMeters: 6000,
      }),
      plannedExercise('sunday-push-up', 'push-up', 'שכיבות סמיכה', 2, '30 חזרות דו־שיפועי'),
      plannedExercise('sunday-jackson', 'jackson', 'ג׳קסונים', 3, '20 חזרות'),
      plannedExercise('sunday-australian-pull-up', 'australian-pull-up', 'מתח אוסטרלי', 4, '20 חזרות'),
    ],
    notesHe: 'ריצה־הליכה + פק״ל פלג גוף עליון',
  },
  {
    id: 'monday-full-body',
    nameHe: 'אימון 2 — כוח מלא',
    type: 'strength',
    dayOfWeek: 1,
    plannedExercises: [
      plannedExercise('monday-push-up', 'push-up', 'שכיבות סמיכה', 1, '3–4 סטים, 10–12 חזרות', {
        targetSets: 4,
        targetRepsMin: 10,
        targetRepsMax: 12,
      }),
      plannedExercise('monday-calf-raise', 'calf-raise-single-leg', 'עליות תאומים רגל אחת', 2, '3–4 סטים, 10–12 חזרות', {
        targetSets: 4,
        targetRepsMin: 10,
        targetRepsMax: 12,
      }),
      plannedExercise('monday-dip', 'dip', 'מקבילים', 3, '3–4 סטים, 10–12 חזרות', {
        targetSets: 4,
        targetRepsMin: 10,
        targetRepsMax: 12,
      }),
      plannedExercise('monday-wall-squat', 'wall-squat', 'סקוואט גב לקיר', 4, '3–4 סטים, 30–40 שניות', {
        targetSets: 4,
        targetDurationSeconds: 40,
      }),
      plannedExercise('monday-eccentric-pull-up', 'eccentric-pull-up', 'מתח אקסצנטרי', 5, 'ירידה של 5 שניות בכל חזרה'),
    ],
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
    plannedExercises: [
      plannedExercise('wednesday-intervals', 'interval-run-300', 'ריצת 300 מטר', 1, '4–5 סבבים: 300 מ׳ ריצה, 60–120 שניות מנוחה', {
        targetDistanceMeters: 300,
        restSeconds: 120,
      }),
      plannedExercise('wednesday-push-up', 'push-up', 'שכיבות סמיכה', 2, '30 חזרות דו־שיפועי'),
      plannedExercise('wednesday-australian-pull-up', 'australian-pull-up', 'מתח אוסטרלי', 3, '20 חזרות'),
    ],
    notesHe: 'ריצת הפוגות + פק״ל פלג גוף עליון',
  },
  {
    id: 'thursday-run-walk-upper',
    nameHe: 'אימון 1 + אימון 3',
    type: 'mixed',
    dayOfWeek: 4,
    plannedExercises: [
      plannedExercise('thursday-run-walk', 'run-walk', 'ריצה־הליכה', 1, '5 סבבים: 2 דקות ריצה, 2 דקות הליכה, השלמה ל־6000 מ׳', {
        targetDistanceMeters: 6000,
      }),
      plannedExercise('thursday-push-up', 'push-up', 'שכיבות סמיכה', 2, '30 חזרות דו־שיפועי'),
      plannedExercise('thursday-jackson', 'jackson', 'ג׳קסונים', 3, '20 חזרות'),
      plannedExercise('thursday-australian-pull-up', 'australian-pull-up', 'מתח אוסטרלי', 4, '20 חזרות'),
    ],
  },
  {
    id: 'friday-full-body',
    nameHe: 'אימון 2 — כוח מלא',
    type: 'strength',
    dayOfWeek: 5,
    plannedExercises: [
      plannedExercise('friday-push-up', 'push-up', 'שכיבות סמיכה', 1, '3–4 סטים, 10–12 חזרות', {
        targetSets: 4,
        targetRepsMin: 10,
        targetRepsMax: 12,
      }),
      plannedExercise('friday-scapular-hang', 'scapular-hang-raise', 'הרמת שכמות בתלייה', 2, '3–4 סטים, 10–12 חזרות', {
        targetSets: 4,
        targetRepsMin: 10,
        targetRepsMax: 12,
      }),
      plannedExercise('friday-dip-scapular', 'dip-scapular-raise', 'הרמת שכמות על מקבילים', 3, '3–4 סטים, 10–12 חזרות', {
        targetSets: 4,
        targetRepsMin: 10,
        targetRepsMax: 12,
      }),
      plannedExercise('friday-plank', 'plank', 'פלאנק', 4, '40 שניות עבודה, 20 שניות מנוחה', {
        targetDurationSeconds: 40,
        restSeconds: 20,
      }),
    ],
  },
  {
    id: 'saturday-rest',
    nameHe: 'שבת שלום',
    type: 'rest',
    dayOfWeek: 6,
    plannedExercises: [],
  },
];

export const seedTrainingPlan: TrainingPlan = {
  id: 'seed-training-plan',
  athleteId: 'seed-athlete',
  activeVersionId: 'seed-plan-version-1',
  titleHe: 'תכנית הכנה מדא״גית',
  createdAt,
  updatedAt: createdAt,
};

export const seedPlanVersion: PlanVersion = {
  id: 'seed-plan-version-1',
  planId: seedTrainingPlan.id,
  athleteId: seedTrainingPlan.athleteId,
  versionNumber: 1,
  createdByUserId: seedTrainingPlan.athleteId,
  createdByRole: 'athlete',
  changeReasonHe: 'הזנת התכנית המקורית',
  workouts: seedTrainingWorkouts,
  createdAt,
};
