import type { PlanVersion, PlannedWorkout, UserRole } from '../domain/types';

export type CreateNextPlanVersionInput = {
  previousVersion: PlanVersion;
  workouts: PlannedWorkout[];
  createdByUserId: string;
  createdByRole: UserRole;
  changeReasonHe: string;
  createdAt: string;
  versionId: string;
};

export const createNextPlanVersion = (input: CreateNextPlanVersionInput): PlanVersion => {
  return {
    id: input.versionId,
    planId: input.previousVersion.planId,
    athleteId: input.previousVersion.athleteId,
    versionNumber: input.previousVersion.versionNumber + 1,
    createdByUserId: input.createdByUserId,
    createdByRole: input.createdByRole,
    changeReasonHe: input.changeReasonHe,
    workouts: structuredClone(input.workouts),
    createdAt: input.createdAt,
  };
};

export const canSavePlanVersion = (input: { isOwner: boolean; canEditPlan: boolean; changeReasonHe: string }) => {
  return (input.isOwner || input.canEditPlan) && input.changeReasonHe.trim().length > 0;
};
