'use client';

import { useEffect, useState } from 'react';

import { getWebAuthRepository } from '../../lib/firebaseClient';
import { authCopy } from './Auth.copy';
import type { AuthViewState } from './Auth.types';

export const useAuthState = (): AuthViewState => {
  const [state, setState] = useState<AuthViewState>({
    status: 'loading',
    user: null,
    errorHe: null,
  });

  useEffect(() => {
    try {
      const auth = getWebAuthRepository();

      return auth.subscribe((user) => {
        setState({
          status: user ? 'authenticated' : 'unauthenticated',
          user,
          errorHe: null,
        });
      });
    } catch {
      setState({
        status: 'configuration_error',
        user: null,
        errorHe: authCopy.errors.configuration,
      });

      return undefined;
    }
  }, []);

  return state;
};
