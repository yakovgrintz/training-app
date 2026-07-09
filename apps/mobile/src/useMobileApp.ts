import { useEffect, useState } from 'react';
import { isFirebaseClientConfigError, type AuthUser } from '@fitness/firebase';

import { getMobileAuthRepository } from './lib/firebaseClient';
import { mobileAuthCopy } from './features/auth/MobileAuth.copy';

export type MobileTab = 'today' | 'workout' | 'runs' | 'progress' | 'surveys' | 'settings';
export type MobileShellStatus = 'loading' | 'unauthenticated' | 'authenticated' | 'configuration_error';

export const useMobileApp = () => {
  const [activeTab, setActiveTab] = useState<MobileTab>('today');
  const [status, setStatus] = useState<MobileShellStatus>('loading');
  const [user, setUser] = useState<AuthUser | null>(null);
  const [errorHe, setErrorHe] = useState<string | null>(null);

  useEffect(() => {
    try {
      const auth = getMobileAuthRepository();

      return auth.subscribe((nextUser) => {
        setUser(nextUser);
        setStatus(nextUser ? 'authenticated' : 'unauthenticated');
        setErrorHe(null);
      });
    } catch (error: unknown) {
      setStatus('configuration_error');
      setErrorHe(isFirebaseClientConfigError(error) ? mobileAuthCopy.errors.configuration : mobileAuthCopy.permissionDenied);

      return undefined;
    }
  }, []);

  const setAuthenticatedUser = (nextUser: AuthUser) => {
    setUser(nextUser);
    setStatus('authenticated');
    setErrorHe(null);
  };

  const signOut = async () => {
    try {
      await getMobileAuthRepository().signOut();
    } finally {
      setUser(null);
      setStatus('unauthenticated');
      setActiveTab('today');
    }
  };

  return {
    activeTab,
    status,
    user,
    errorHe,
    setActiveTab,
    setAuthenticatedUser,
    signOut,
  };
};
