import { createAuthRepository, initializeFirebaseServices, readFirebaseClientConfig, type AuthRepository } from '@fitness/firebase';

declare const process: {
  env: Record<string, string | undefined>;
};

let authRepository: AuthRepository | null = null;

export const getMobileAuthRepository = () => {
  if (authRepository) {
    return authRepository;
  }

  const services = initializeFirebaseServices(readFirebaseClientConfig(process.env));
  authRepository = createAuthRepository(services.auth);

  return authRepository;
};
