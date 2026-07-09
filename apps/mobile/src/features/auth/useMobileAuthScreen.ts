import { useState } from 'react';

import { isFirebaseClientConfigError, type AuthRepository, type AuthUser } from '@fitness/firebase';

import { getMobileAuthRepository } from '../../lib/firebaseClient';
import { mobileAuthCopy } from './MobileAuth.copy';

export type MobileAuthStatus = 'loading' | 'unauthenticated' | 'authenticated' | 'permission_denied' | 'configuration_error';

export type MobileAuthState = {
  status: MobileAuthStatus;
  user: AuthUser | null;
};

const createRepository = (): AuthRepository => getMobileAuthRepository();

export const useMobileAuthScreen = (onAuthenticated: (user: AuthUser) => void, repositoryFactory = createRepository) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [errorHe, setErrorHe] = useState<string | null>(null);
  const [messageHe, setMessageHe] = useState<string | null>(null);

  const signIn = async () => {
    setIsLoading(true);
    setErrorHe(null);
    setMessageHe(null);

    try {
      const user = await repositoryFactory().signInWithEmail(email, password);
      onAuthenticated(user);
    } catch (error: unknown) {
      setErrorHe(isFirebaseClientConfigError(error) ? mobileAuthCopy.errors.configuration : mobileAuthCopy.errors.credentials);
    } finally {
      setIsLoading(false);
    }
  };

  const resetPassword = async () => {
    setIsResetting(true);
    setErrorHe(null);
    setMessageHe(null);

    try {
      await repositoryFactory().sendPasswordReset(email);
      setMessageHe(mobileAuthCopy.resetPasswordSuccess);
    } catch (error: unknown) {
      setErrorHe(isFirebaseClientConfigError(error) ? mobileAuthCopy.errors.configuration : mobileAuthCopy.errors.resetPassword);
    } finally {
      setIsResetting(false);
    }
  };

  return {
    email,
    password,
    isLoading,
    isResetting,
    errorHe,
    messageHe,
    setEmail,
    setPassword,
    signIn,
    resetPassword,
  };
};
