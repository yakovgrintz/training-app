'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { getWebAuthRepository } from '../../lib/firebaseClient';
import { useAuthState } from '../auth';

export const useDashboardShell = () => {
  const router = useRouter();
  const authState = useAuthState();

  useEffect(() => {
    if (authState.status === 'unauthenticated') {
      router.replace('/login');
    }
  }, [authState.status, router]);

  const signOut = async () => {
    const auth = getWebAuthRepository();
    await auth.signOut();
    router.replace('/login');
  };

  return {
    ...authState,
    signOut,
  };
};
