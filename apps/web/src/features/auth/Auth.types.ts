import type { AuthUser } from '@fitness/firebase';

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated' | 'configuration_error';

export type AuthViewState = {
  status: AuthStatus;
  user: AuthUser | null;
  errorHe: string | null;
};
