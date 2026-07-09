import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  type Auth,
  type Unsubscribe,
  type User,
} from 'firebase/auth';

export type AuthUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
};

export type AuthStateHandler = (user: AuthUser | null) => void;

const toAuthUser = (user: User): AuthUser => {
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
  };
};

export type AuthRepository = {
  getCurrentUser: () => AuthUser | null;
  subscribe: (handler: AuthStateHandler) => Unsubscribe;
  signInWithEmail: (email: string, password: string) => Promise<AuthUser>;
  signUpWithEmail: (email: string, password: string) => Promise<AuthUser>;
  sendPasswordReset: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
};

export const createAuthRepository = (auth: Auth): AuthRepository => {
  return {
    getCurrentUser: () => {
      return auth.currentUser ? toAuthUser(auth.currentUser) : null;
    },
    subscribe: (handler) => {
      return onAuthStateChanged(auth, (user) => {
        handler(user ? toAuthUser(user) : null);
      });
    },
    signInWithEmail: async (email, password) => {
      const credential = await signInWithEmailAndPassword(auth, email, password);
      return toAuthUser(credential.user);
    },
    signUpWithEmail: async (email, password) => {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      return toAuthUser(credential.user);
    },
    sendPasswordReset: async (email) => {
      await sendPasswordResetEmail(auth, email);
    },
    signOut: async () => {
      await signOut(auth);
    },
  };
};
