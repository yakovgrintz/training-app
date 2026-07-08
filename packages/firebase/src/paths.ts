export const firestorePaths = {
  user: (userId: string) => `users/${userId}`,
  coachAthleteLink: (coachId: string, athleteId: string) => `coachAthleteLinks/${coachId}_${athleteId}`,
  trainingPlan: (planId: string) => `trainingPlans/${planId}`,
  planVersion: (planId: string, versionId: string) => `trainingPlans/${planId}/versions/${versionId}`,
  workoutLog: (logId: string) => `workoutLogs/${logId}`,
  exercise: (exerciseId: string) => `exercises/${exerciseId}`,
  testSurvey: (surveyId: string) => `testSurveys/${surveyId}`,
  auditLog: (auditId: string) => `auditLogs/${auditId}`,
};
