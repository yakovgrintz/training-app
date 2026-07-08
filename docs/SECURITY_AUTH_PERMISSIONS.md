# Security, Auth, and Permissions

## Goals

- Same Firebase Auth works for mobile and web.
- No dashboard access without authentication.
- Coach access is explicit and revocable.
- Editing plans requires permission.
- Health-derived data is treated as private.

## Roles

- Athlete: owns personal data.
- Coach: can view/edit only linked athletes according to permissions.
- Admin: future commercial system role.

## Permission design

Use `coachAthleteLinks` documents.

Minimum permissions:

- `viewDashboard`
- `viewRawLogs`
- `editPlan`
- `addExercises`
- `comment`

## Access examples

### Athlete

Can:

- Read own plans.
- Write own plans.
- Read/write own workout logs.
- Revoke coach access.

### Coach

Can:

- View dashboard if active link + `viewDashboard`.
- View raw logs if active link + `viewRawLogs`.
- Create plan version if active link + `editPlan`.
- Add exercise if active link + `addExercises`.

Cannot:

- Access athletes without active link.
- Edit logs unless explicitly added later.
- Access private settings.

## Firestore rules checklist

- Check `request.auth != null`.
- Check ownership by `athleteId == request.auth.uid`.
- Check link documents for coach access.
- Validate immutable fields where possible.
- Enforce create-only version history.
- Prevent direct updates to old plan versions.
- Prevent coach reading raw logs without `viewRawLogs`.

## Privacy copy in Hebrew

- `הנתונים שלך פרטיים כברירת מחדל.`
- `אפשר לבטל גישה למדא״גית בכל רגע.`
- `דופק יוצג רק אם נמצא מקור דופק באימון.`
