'use client';

import { useEffect, useState } from 'react';

import { getWebAuthRepository } from '../../lib/firebaseClient';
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
        errorHe: 'חסרה הגדרת Firebase לסביבת הפיתוח.',
      });

      return undefined;
    }
  }, []);

  return state;
};
