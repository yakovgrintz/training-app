# PRD — Hebrew Fitness Training Platform

## 1. Product summary

A Hebrew RTL training platform for an athlete and coach/מדא״גית.

The system lets users manage a training plan, perform guided workouts from a mobile app, log actual performance, import running metrics from Apple Health, and view dashboards on desktop.

The system does **not** automatically suggest progression or decide when to increase difficulty. The athlete and coach edit workouts manually.

## 2. Target users

### Athlete

- Performs the workouts from mobile.
- Logs actual sets, reps, duration, failure, RPE, pain, and notes.
- Runs with iPhone in pocket.
- May use Apple Fitness during runs.
- Wants dashboards on mobile and desktop.

### Coach / מדא״גית

- Views athlete dashboards from desktop.
- Edits workouts and adds exercises.
- Reviews adherence, performance, pain, RPE, running metrics, and test surveys.

### Future admin

- Manages commercial organizations, coaches, users, permissions, and billing in a later phase.

## 3. Core problems

1. Training plans are currently static documents.
2. The athlete needs to log what actually happened per exercise.
3. Running metrics should be imported automatically where possible.
4. Coach needs a desktop view and plan editor.
5. Audio cues must guide running and strength workouts without needing to look at the phone.
6. Authentication and permissions must work for mobile and web.

## 4. Success criteria

- Athlete can open the mobile app and see today's workout in Hebrew.
- Athlete can perform a guided run with fully controlled audio cues from the iPhone.
- Athlete can log every strength exercise by set/reps/time/RPE/failure/notes.
- Athlete can import a running workout from HealthKit.
- If heart-rate data exists, the dashboard shows average and max heart rate.
- If no heart-rate data exists, the UI explains that no heart-rate source was found.
- Athlete and coach can edit workouts from the web.
- Editing creates a new plan version.
- Old workout logs remain tied to the old plan version.
- Coach access is authenticated and permission-based.
- The platform is Hebrew RTL from day one.

## 5. Non-goals

- No automatic progression recommendations.
- No automatic medical guidance.
- No Apple Watch dependency.
- No WorkoutKit dependency for core workout execution.
- No Redux.
- No English-first UI.

## 6. Features

### Mobile app

- Login/signup.
- Today screen.
- Guided run player.
- Strength workout player.
- Exercise logging.
- End-of-workout survey.
- Test survey.
- HealthKit import.
- Basic progress view.
- Settings and permissions.

### Web dashboard

- Login/signup.
- Athlete dashboard.
- Coach dashboard.
- Workout plan editor.
- Exercise library editor.
- Plan version history.
- Coach-athlete sharing permissions.
- Charts and filters.

### Backend/Firebase

- Firebase Auth.
- Firestore schema.
- Firestore Security Rules.
- Audit trail for plan changes.
- Future multi-tenant structure.

## 7. Primary user flows

### Flow A — Athlete logs strength workout

1. Athlete opens mobile app.
2. Today screen shows planned workout.
3. Athlete starts workout.
4. App guides exercise/rest flow with cues.
5. Athlete logs sets and reps after each exercise or set.
6. Athlete fills survey.
7. Log is saved to Firestore.
8. Dashboard updates.

### Flow B — Athlete imports run

1. Athlete runs with Apple Fitness or app-guided run.
2. Athlete opens app.
3. App asks HealthKit permission if not granted.
4. App lists recent runs.
5. Athlete attaches run to planned workout.
6. App imports duration, distance, pace, active energy, and heart rate if available.
7. Athlete fills survey.
8. Dashboard updates.

### Flow C — Coach edits plan

1. Coach logs into web dashboard.
2. Coach selects athlete.
3. Coach opens plan editor.
4. Coach edits workout or adds exercise.
5. Coach saves as new plan version with reason.
6. Athlete sees updated plan in mobile app.

## 8. Constraints

- Hebrew RTL.
- iPhone in pocket for runs.
- No Apple Watch required.
- Future Android support.
- Desktop dashboard required.
- Health/fitness data must be treated as private.
