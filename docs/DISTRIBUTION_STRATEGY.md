# Distribution Strategy

## Purpose

This project is not intended for public App Store release in the initial phase.

The first phase is focused on:

- Local development
- Installing the mobile app directly on the developer's iPhone
- Testing HealthKit integration on a real iOS device
- Using the web dashboard privately
- Supporting future private beta distribution
- Keeping the architecture ready for possible commercial release later

The app should be built as a real product, but distribution should remain private until explicitly changed.

---

## Current Phase: Private Development

In the initial phase, the mobile app should be installed directly from Xcode onto the developer's personal iPhone.

This means:

- No App Store release
- No public TestFlight release
- No public marketing site
- No production billing
- No public user onboarding flow beyond what is needed for testing

The app may still use:

- Firebase Auth
- Firestore
- Firebase Hosting for the web dashboard
- HealthKit on a real iPhone
- Local development builds
- Internal seeded training plans

---

## iOS Development Requirements

The iOS app must be tested on a real iPhone for HealthKit-related features.

The simulator is not enough for full HealthKit validation.

Required iOS capabilities may include:

- HealthKit
- Background Modes, if guided running/audio/location is implemented
- Location permissions, if the app records guided runs itself
- Audio/background audio, if workout cues must continue while the phone is locked or in the pocket

Do not assume App Store release is required for development.

---

## HealthKit Policy

HealthKit support should be implemented only for legitimate fitness tracking needs.

The app may request access to read:

- Workouts
- Running/walking distance
- Active energy
- Heart rate, if available
- Workout route, only if needed and explicitly implemented

The app may write workout data to HealthKit only if this is intentionally implemented later.

Important:

- The app must ask for HealthKit permissions clearly.
- The user must understand what data is being read.
- If heart rate data is not available, the app should show a clear empty state.
- The iPhone alone usually does not provide continuous heart-rate data. Heart-rate data normally requires Apple Watch or an external heart-rate sensor that syncs to Apple Health.

---

## Apple Watch

Apple Watch is not required in the initial product.

Do not build features that depend on Apple Watch unless explicitly requested.

WorkoutKit should not be treated as the main workout engine for this project, because the current requirement is:

- No Apple Watch dependency
- Full control over workout cues from the iPhone
- Running with the iPhone in the pocket

The app should use its own guided workout engine for cues, segments, rest timers, and strength-workout guidance.

---

## Guided Running Distribution Assumption

The guided running feature should work from the mobile app itself.

The expected flow:

1. User starts a guided run from the mobile app.
2. The app plays Hebrew audio cues or beeps.
3. The phone may be locked or in the user's pocket.
4. The app tracks time and optionally distance/GPS.
5. The user completes a post-workout survey.
6. The workout log is saved to Firestore.
7. HealthKit import/export may be used where appropriate.

This should be designed as a native-capable mobile feature, not a web feature.

---

## Web Dashboard Distribution

The web dashboard is separate from App Store distribution.

It can be deployed privately using:

- Firebase Hosting
- Vercel
- Another private hosting provider

The dashboard must require Firebase Auth.

There should be no public dashboard access.

The dashboard is intended for:

- The athlete
- The coach / מדא״גית
- Future admin users

---

## Authentication

Authentication is required for both:

- Mobile app
- Web dashboard

The same Firebase Auth identity should be used across both apps.

The system should support roles:

- athlete
- coach
- admin

The system should support coach-athlete sharing permissions.

A coach may edit a user's training plan only if the athlete has granted permission or if the organization model later allows it.

---

## Private Beta Options

If the app needs to be shared with the coach or a small group before App Store release, use one of these options.

### Option 1: Xcode Direct Install

Best for:

- Developer's own iPhone
- Very early testing
- Debugging HealthKit and native modules

Limitations:

- Not convenient for many users
- Requires developer setup

### Option 2: TestFlight

Best for:

- Private beta
- Testing with the coach
- Testing with a small controlled group

Notes:

- TestFlight is not the same as public App Store release.
- It still requires Apple Developer Program and App Store Connect setup.
- External testing may require Apple beta review.

### Option 3: Ad Hoc Distribution

Best for:

- Controlled distribution to known devices
- Internal testing without TestFlight

Limitations:

- Requires Apple Developer Program
- Requires registering device UDIDs
- Less convenient than TestFlight for ongoing updates

---

## Android Future

The project should not be locked to Apple-only architecture.

The mobile app should be React Native with platform abstractions.

Use interfaces such as:

```ts
export interface HealthProvider {
  requestPermissions: () => Promise<void>;
  getRecentRunningWorkouts: () => Promise<ImportedRun[]>;
}

export interface GuidedWorkoutEngine {
  startWorkout: (plan: GuidedWorkoutPlan) => Promise<void>;
  stopWorkout: () => Promise<GuidedWorkoutSummary>;
}

Expected platform implementations:

iOS: HealthKit + Swift native modules
Android: Health Connect + Kotlin native modules

Do not put HealthKit-specific logic directly inside UI components.

Commercial Readiness

Even though the app is private at first, the architecture should remain ready for possible commercial use.

That means:

Firebase Auth from the beginning
Firestore rules from the beginning
Role-based access from the beginning
Coach-athlete permissions from the beginning
Plan versioning from the beginning
No hardcoded single-user assumptions
No direct Firestore access from UI components
No secrets committed to the repo

Commercial features are not required initially:

Payments
Public landing page
App Store listing
Organization billing
Multi-coach marketplace
Public onboarding funnel
Codex Instructions

When implementing iOS or distribution-related tasks, Codex must follow these assumptions:

Do not assume the app is being released to the App Store now.
Do not implement App Store metadata, screenshots, subscription logic, or review text unless explicitly requested.
Prioritize local iPhone development through Xcode.
Keep TestFlight and Ad Hoc as future private beta options.
Keep the web dashboard independently deployable and protected by Firebase Auth.
Do not require Apple Watch.
Do not use WorkoutKit as the main workout engine unless the requirements change.
Keep the system ready for future Android support.
Keep HealthKit code behind a platform abstraction.
Keep all distribution assumptions documented and explicit.
Current Decision

Current distribution decision:

Build for private development first.
Install the iOS app directly on the developer's iPhone.
Use the web dashboard privately with Firebase Auth.
Do not publish to the App Store in the initial phase.
Keep TestFlight / Ad Hoc / App Store as future options.