"use client";

import { onAuthStateChanged, signInAnonymously, signOut, User } from "firebase/auth";
import { useCallback, useEffect, useMemo, useState } from "react";
import { getFirebaseAuthClient, isFirebaseConfigured } from "@/lib/firebase/client";

export interface AuthSessionState {
  user: User | null;
  loading: boolean;
  error: string | null;
  signIn: () => Promise<void>;
  signOutUser: () => Promise<void>;
}

export function useAuthSession(): AuthSessionState {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setLoading(false);
      setError("Firebase env vars are missing. Fill `.env.local` to continue.");
      return;
    }

    const auth = getFirebaseAuthClient();
    const unsubscribe = onAuthStateChanged(
      auth,
      (nextUser) => {
        setUser(nextUser);
        setLoading(false);
      },
      (authError) => {
        setError(authError.message);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  const signIn = useCallback(async () => {
    if (!isFirebaseConfigured) {
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const auth = getFirebaseAuthClient();
      await signInAnonymously(auth);
    } catch (authError) {
      setError(getReadableAuthError(authError));
      setLoading(false);
    }
  }, []);

  const signOutUser = useCallback(async () => {
    if (!isFirebaseConfigured) {
      return;
    }

    setError(null);
    try {
      const auth = getFirebaseAuthClient();
      await signOut(auth);
    } catch (authError) {
      setError(getReadableAuthError(authError));
    }
  }, []);

  return useMemo(
    () => ({
      user,
      loading,
      error,
      signIn,
      signOutUser
    }),
    [error, loading, signIn, signOutUser, user]
  );
}

function getReadableAuthError(error: unknown): string {
  if (!error || typeof error !== "object") {
    return "Authentication failed. Please check Firebase Auth settings.";
  }

  const message = "message" in error && typeof error.message === "string" ? error.message : "";
  const code = "code" in error && typeof error.code === "string" ? error.code : "";

  if (code.includes("auth/configuration-not-found")) {
    return "Anonymous auth is not enabled. In Firebase Console, open Authentication -> Sign-in method -> enable Anonymous.";
  }

  if (code.includes("auth/invalid-api-key")) {
    return "Invalid Firebase API key. Please verify NEXT_PUBLIC_FIREBASE_API_KEY in .env.local.";
  }

  if (code.includes("auth/network-request-failed")) {
    return "Network error while signing in to Firebase. Please check your connection and try again.";
  }

  return message || "Authentication failed. Please check Firebase Auth settings.";
}
