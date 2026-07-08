# Decision Log

## D001 — No automatic progression

The system will not automatically recommend increasing difficulty or changing training levels. The athlete and coach edit workouts manually.

## D002 — Web editor required

Training plans must be editable from the desktop web dashboard.

## D003 — Mobile app required

A web-only app is insufficient because the product needs HealthKit import, guided run cues, and phone-in-pocket workout execution.

## D004 — No Apple Watch dependency

The athlete does not have an Apple Watch. The app must work from the iPhone.

## D005 — WorkoutKit not core engine

WorkoutKit is not the core engine because the athlete needs full cue control from the iPhone and no Apple Watch dependency.

## D006 — Firebase Auth shared by web and mobile

The same auth system must protect both the app and dashboard.

## D007 — Plan versioning required

Every plan edit creates a new version. Historical logs must reference the old version.

## D008 — Hebrew RTL from day one

The app and dashboard are Hebrew-first products.

## D009 — Jotai allowed, Redux forbidden

Jotai may be used for lightweight client UI state. Redux must not be used.
