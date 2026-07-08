'use client';

import { type FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';

import { getWebAuthRepository } from '../../lib/firebaseClient';

export const useLoginScreen = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorHe, setErrorHe] = useState<string | null>(null);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setErrorHe(null);

    try {
      const auth = getWebAuthRepository();
      await auth.signInWithEmail(email, password);
      router.replace('/dashboard/athlete');
    } catch {
      setErrorHe('לא הצלחנו להתחבר. בדוק אימייל וסיסמה ונסה שוב.');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    email,
    password,
    isLoading,
    errorHe,
    setEmail,
    setPassword,
    submit,
  };
};
