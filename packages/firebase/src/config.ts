export type FirebaseClientConfig = {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId: string;
  useEmulators?: boolean;
};

export class FirebaseClientConfigError extends Error {
  constructor() {
    super('Missing Firebase client environment variables.');
    this.name = 'FirebaseClientConfigError';
  }
}

export const isFirebaseClientConfigError = (error: unknown) => {
  return error instanceof FirebaseClientConfigError;
};

export const readFirebaseClientConfig = (env: Record<string, string | undefined>): FirebaseClientConfig => {
  const apiKey = env.NEXT_PUBLIC_FIREBASE_API_KEY;
  const authDomain = env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
  const projectId = env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const appId = env.NEXT_PUBLIC_FIREBASE_APP_ID;

  if (!apiKey || !authDomain || !projectId || !appId) {
    throw new FirebaseClientConfigError();
  }

  const config: FirebaseClientConfig = {
    apiKey,
    authDomain,
    projectId,
    appId,
    useEmulators: env.NEXT_PUBLIC_USE_FIREBASE_EMULATORS === 'true',
  };

  if (env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET) {
    config.storageBucket = env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET;
  }

  if (env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID) {
    config.messagingSenderId = env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID;
  }

  return config;
};
