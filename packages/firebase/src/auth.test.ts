import { describe, expect, it, vi } from 'vitest';

import { createAuthRepository } from './auth';

const firebaseAuthMocks = vi.hoisted(() => {
  return {
    sendPasswordResetEmail: vi.fn().mockResolvedValue(undefined),
  };
});

vi.mock('firebase/auth', () => {
  return {
    createUserWithEmailAndPassword: vi.fn(),
    onAuthStateChanged: vi.fn(),
    sendPasswordResetEmail: firebaseAuthMocks.sendPasswordResetEmail,
    signInWithEmailAndPassword: vi.fn(),
    signOut: vi.fn(),
  };
});

describe('createAuthRepository', () => {
  it('delegates password reset to Firebase Auth', async () => {
    const auth = { currentUser: null };
    const repository = createAuthRepository(auth as never);

    await repository.sendPasswordReset('user@example.com');

    expect(firebaseAuthMocks.sendPasswordResetEmail).toHaveBeenCalledWith(auth, 'user@example.com');
  });
});
