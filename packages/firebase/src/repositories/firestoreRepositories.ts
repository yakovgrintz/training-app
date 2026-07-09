import type { CoachAthleteLink, Exercise, PlanVersion, TrainingPlan, UserProfile, WorkoutLog } from '@fitness/core';
import type { Firestore } from 'firebase/firestore';

import { firestorePaths } from '../paths';
import { firestoreRepositoryPrimitives as dbOps } from './firestoreRepository';
import type { FitnessRepositories } from './types';

export const createFirestoreRepositories = (db: Firestore): FitnessRepositories => {
  return {
    users: {
      getById: (userId) => dbOps.readDocument<UserProfile>(db, firestorePaths.user(userId)),
      upsert: (profile) => dbOps.writeDocument(db, firestorePaths.user(profile.id), profile),
    },
    trainingPlans: {
      getById: (planId) => dbOps.readDocument<TrainingPlan>(db, firestorePaths.trainingPlan(planId)),
      create: (plan) => dbOps.writeDocument(db, firestorePaths.trainingPlan(plan.id), plan),
      updateActiveVersion: (planId, activeVersionId, updatedAt) => {
        return dbOps.patchDocument(db, firestorePaths.trainingPlan(planId), { activeVersionId, updatedAt });
      },
    },
    planVersions: {
      getById: (planId, versionId) => dbOps.readDocument<PlanVersion>(db, firestorePaths.planVersion(planId, versionId)),
      create: (version) => dbOps.writeDocument(db, firestorePaths.planVersion(version.planId, version.id), version),
      listForPlan: (planId) => {
        return dbOps.listCollection<PlanVersion>(db, firestorePaths.planVersions(planId), [dbOps.orderBy('versionNumber', 'desc')]);
      },
      saveNewActiveVersion: async (input) => {
        const batch = dbOps.writeBatch(db);
        batch.set(dbOps.doc(db, firestorePaths.planVersion(input.planId, input.version.id)), input.version);
        batch.update(dbOps.doc(db, firestorePaths.trainingPlan(input.planId)), {
          activeVersionId: input.version.id,
          updatedAt: input.updatedAt,
        });
        batch.set(dbOps.doc(db, firestorePaths.auditLog(input.auditLog.id)), input.auditLog);
        await batch.commit();
      },
    },
    exercises: {
      getById: (exerciseId) => dbOps.readDocument<Exercise>(db, firestorePaths.exercise(exerciseId)),
      create: (exercise) => dbOps.writeDocument(db, firestorePaths.exercise(exercise.id), exercise),
      listBuiltIn: () => dbOps.listCollection<Exercise>(db, firestorePaths.exercises(), [dbOps.where('isBuiltIn', '==', true)]),
    },
    workoutLogs: {
      getById: (logId) => dbOps.readDocument<WorkoutLog>(db, firestorePaths.workoutLog(logId)),
      create: (log) => dbOps.writeDocument(db, firestorePaths.workoutLog(log.id), log),
      listForAthlete: (athleteId) => {
        return dbOps.listCollection<WorkoutLog>(db, firestorePaths.workoutLogs(), [
          dbOps.where('athleteId', '==', athleteId),
          dbOps.orderBy('date', 'desc'),
        ]);
      },
    },
    coachAthleteLinks: {
      getByCoachAndAthlete: (coachId, athleteId) => {
        return dbOps.readDocument<CoachAthleteLink>(db, firestorePaths.coachAthleteLink(coachId, athleteId));
      },
      listForCoach: (coachId) => {
        return dbOps.listCollection<CoachAthleteLink>(db, firestorePaths.coachAthleteLinks(), [dbOps.where('coachId', '==', coachId)]);
      },
      listForAthlete: (athleteId) => {
        return dbOps.listCollection<CoachAthleteLink>(db, firestorePaths.coachAthleteLinks(), [dbOps.where('athleteId', '==', athleteId)]);
      },
      create: (link) => dbOps.writeDocument(db, firestorePaths.coachAthleteLink(link.coachId, link.athleteId), link),
      update: (link) => dbOps.writeDocument(db, firestorePaths.coachAthleteLink(link.coachId, link.athleteId), link),
    },
  };
};
