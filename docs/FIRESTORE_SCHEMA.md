# Firestore Schema

## Collections

```txt
users/{userId}
  profile
  privateSettings

coachAthleteLinks/{linkId}

trainingPlans/{planId}
  versions/{planVersionId}

exercises/{exerciseId}

workoutLogs/{workoutLogId}

testSurveys/{testSurveyId}

auditLogs/{auditLogId}

organizations/{orgId}          // future commercial support
  members/{memberId}
```

## users/{userId}

```json
{
  "displayName": "יעקב",
  "email": "...",
  "roles": ["athlete"],
  "defaultLanguage": "he",
  "createdAt": "serverTimestamp",
  "updatedAt": "serverTimestamp"
}
```

## coachAthleteLinks/{linkId}

```json
{
  "coachId": "uid",
  "athleteId": "uid",
  "status": "active",
  "permissions": {
    "viewDashboard": true,
    "viewRawLogs": true,
    "editPlan": true,
    "addExercises": true,
    "comment": true
  },
  "createdAt": "serverTimestamp",
  "updatedAt": "serverTimestamp"
}
```

## trainingPlans/{planId}

```json
{
  "athleteId": "uid",
  "activeVersionId": "version-id",
  "titleHe": "תכנית מדא״גית",
  "createdAt": "serverTimestamp",
  "updatedAt": "serverTimestamp"
}
```

## trainingPlans/{planId}/versions/{planVersionId}

Stores a full snapshot of workouts for that version.

```json
{
  "planId": "plan-id",
  "athleteId": "uid",
  "versionNumber": 1,
  "createdByUserId": "uid",
  "createdByRole": "coach",
  "changeReasonHe": "הזנת התכנית המקורית",
  "workouts": [],
  "createdAt": "serverTimestamp"
}
```

## workoutLogs/{workoutLogId}

```json
{
  "athleteId": "uid",
  "planId": "plan-id",
  "planVersionId": "version-id",
  "plannedWorkoutId": "planned-workout-id",
  "date": "2026-07-08",
  "type": "mixed",
  "source": "mixed",
  "status": "completed",
  "exercises": [],
  "run": null,
  "survey": {},
  "createdAt": "serverTimestamp",
  "updatedAt": "serverTimestamp"
}
```

## exercises/{exerciseId}

Can be built-in or user/coach-created.

```json
{
  "ownerUserId": "uid-or-null",
  "isBuiltIn": true,
  "nameHe": "שכיבות סמיכה",
  "category": "push",
  "measurementType": "reps",
  "defaultRestSeconds": 90,
  "instructionsHe": "...",
  "createdAt": "serverTimestamp",
  "updatedAt": "serverTimestamp"
}
```

## auditLogs/{auditLogId}

```json
{
  "actorUserId": "uid",
  "actorRole": "coach",
  "action": "plan_version_created",
  "targetType": "trainingPlan",
  "targetId": "plan-id",
  "athleteId": "uid",
  "metadata": {},
  "createdAt": "serverTimestamp"
}
```
