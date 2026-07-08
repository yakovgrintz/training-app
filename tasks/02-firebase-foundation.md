# Task 02 — Firebase Foundation

## Goal

Create Firebase integration boundaries.

## Build

- Firebase app initialization.
- Auth wrapper.
- Firestore path builders.
- Repository interfaces.
- Repository implementations for:
  - users
  - plans
  - plan versions
  - exercises
  - workout logs
  - coach-athlete links
- Initial `firestore.rules`.

## Acceptance criteria

- UI packages do not import raw Firestore SDK directly.
- Security rules include ownership and coach-link checks.
- Emulator-friendly config exists.
