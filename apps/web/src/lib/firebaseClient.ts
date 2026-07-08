'use client';

import { createAuthRepository, initializeFirebaseServices, readFirebaseClientConfig, type AuthRepository } from '@fitness/firebase';

let authRepository: AuthRepository | null = null;

export const getWebAuthRepository = () => {
  if (authRepository) {
    return authRepository;
  }

  const services = initializeFirebaseServices(readFirebaseClientConfig(process.env));
  authRepository = createAuthRepository(services.auth);

  return authRepository;
};
