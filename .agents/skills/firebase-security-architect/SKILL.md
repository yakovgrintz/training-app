---
name: firebase-security-architect
description: Use for Firebase Auth, Firestore schema, Firestore Security Rules, multi-tenant permissions, coach-athlete sharing, and privacy of fitness/health data.
---

# Skill: Firebase Security Architect

## Security goals

- Firebase Auth shared by mobile and web.
- Athlete data is private by default.
- Coach can access athlete only via explicit active link.
- Plan editing requires permission.
- Raw logs and health-derived metrics are protected.
- Future commercial multi-tenant structure must be supported.

## Roles

- `athlete`
- `coach`
- `admin`

A user may have multiple roles over time, but start simple.

## Permission model

Use explicit link documents:

```ts
CoachAthleteLink = {
  coachId: string;
  athleteId: string;
  status: 'pending' | 'active' | 'revoked';
  permissions: {
    viewDashboard: boolean;
    viewRawLogs: boolean;
    editPlan: boolean;
    addExercises: boolean;
    comment: boolean;
  };
}
```

## Firestore rules principles

- Users can read/write their own profile.
- Athletes can read/write their own plans/logs.
- Coaches can read dashboards if active link allows `viewDashboard`.
- Coaches can edit plan versions if active link allows `editPlan`.
- Coaches cannot read raw logs unless `viewRawLogs` is true.
- Never trust client role claims alone unless backed by server-verified custom claims or Firestore permission documents.

## Privacy

- Do not expose HealthKit raw identifiers to coaches unless needed.
- Do not store more health data than needed for dashboards.
- Allow athlete to revoke coach access.
- Store plan edit audit trail.
