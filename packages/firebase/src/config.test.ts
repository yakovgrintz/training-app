import { describe, expect, it } from 'vitest';

import { isFirebaseClientConfigError, readFirebaseClientConfig } from './config';

describe('readFirebaseClientConfig', () => {
  it('reads required Firebase client env values', () => {
    expect(
      readFirebaseClientConfig({
        NEXT_PUBLIC_FIREBASE_API_KEY: 'api-key',
        NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: 'project.firebaseapp.com',
        NEXT_PUBLIC_FIREBASE_PROJECT_ID: 'project-id',
        NEXT_PUBLIC_FIREBASE_APP_ID: 'app-id',
        NEXT_PUBLIC_USE_FIREBASE_EMULATORS: 'true',
      }),
    ).toEqual({
      apiKey: 'api-key',
      authDomain: 'project.firebaseapp.com',
      projectId: 'project-id',
      appId: 'app-id',
      useEmulators: true,
    });
  });

  it('throws a typed setup error when required env values are missing', () => {
    try {
      readFirebaseClientConfig({});
      throw new Error('Expected config read to fail.');
    } catch (error: unknown) {
      expect(isFirebaseClientConfigError(error)).toBe(true);
    }
  });
});
