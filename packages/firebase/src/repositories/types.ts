import type { AuditLog, CoachAthleteLink, Exercise, PlanVersion, TrainingPlan, UserProfile, WorkoutLog } from '@fitness/core';

export type UserRepository = {
  getById: (userId: string) => Promise<UserProfile | null>;
  upsert: (profile: UserProfile) => Promise<void>;
};

export type TrainingPlanRepository = {
  getById: (planId: string) => Promise<TrainingPlan | null>;
  create: (plan: TrainingPlan) => Promise<void>;
  updateActiveVersion: (planId: string, activeVersionId: string, updatedAt: string) => Promise<void>;
};

export type PlanVersionRepository = {
  getById: (planId: string, versionId: string) => Promise<PlanVersion | null>;
  create: (version: PlanVersion) => Promise<void>;
  listForPlan: (planId: string) => Promise<PlanVersion[]>;
  saveNewActiveVersion: (input: SaveNewActivePlanVersionInput) => Promise<void>;
};

export type SaveNewActivePlanVersionInput = {
  planId: string;
  version: PlanVersion;
  updatedAt: string;
  auditLog: AuditLog;
};

export type ExerciseRepository = {
  getById: (exerciseId: string) => Promise<Exercise | null>;
  create: (exercise: Exercise) => Promise<void>;
  listBuiltIn: () => Promise<Exercise[]>;
};

export type WorkoutLogRepository = {
  getById: (logId: string) => Promise<WorkoutLog | null>;
  create: (log: WorkoutLog) => Promise<void>;
  listForAthlete: (athleteId: string) => Promise<WorkoutLog[]>;
};

export type CoachAthleteLinkRepository = {
  getByCoachAndAthlete: (coachId: string, athleteId: string) => Promise<CoachAthleteLink | null>;
  listForCoach: (coachId: string) => Promise<CoachAthleteLink[]>;
  listForAthlete: (athleteId: string) => Promise<CoachAthleteLink[]>;
  create: (link: CoachAthleteLink) => Promise<void>;
  update: (link: CoachAthleteLink) => Promise<void>;
};

export type FitnessRepositories = {
  users: UserRepository;
  trainingPlans: TrainingPlanRepository;
  planVersions: PlanVersionRepository;
  exercises: ExerciseRepository;
  workoutLogs: WorkoutLogRepository;
  coachAthleteLinks: CoachAthleteLinkRepository;
};
