"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { AuthService } from "@/services/AuthService";
import { User } from "@/types/auth";

interface AuthContextValue {
  /** The currently signed-in user, or null when logged out. */
  user: User | null;
  /** Whether the initial session read from the backend is still in flight. */
  isLoading: boolean;
  /** Replace the current user (e.g. right after a successful sign-up/login). */
  setUser: (user: User | null) => void;
  /** Re-read the session from the backend (e.g. after an OAuth redirect). */
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

/** Key under which the signed-in user is cached in localStorage. */
const STORAGE_KEY = "carbuy.auth.user";

/** Read the cached user from localStorage (client only). */
function readStoredUser(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

/** Persist (or clear) the cached user in localStorage (client only). */
function writeStoredUser(user: User | null): void {
  if (typeof window === "undefined") return;
  try {
    if (user) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors (e.g. private mode / quota).
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Setting the user also caches it so a reload keeps the session visible even
  // when the separate session backend is briefly unreachable.
  const setUser = useCallback((next: User | null) => {
    setUserState(next);
    writeStoredUser(next);
  }, []);

  const refresh = useCallback(async () => {
    const session = await AuthService.getSession();
    if (session.authenticated && session.user) setUser(session.user);
  }, [setUser]);

  // Bootstrap the session once on mount: hydrate from the cache immediately so
  // the header reflects a signed-in user without a flash, then reconcile with
  // the backend. The backend result only ever *sets* a user; it never clears a
  // freshly set one, which previously caused a race where a slow/unreachable
  // session endpoint overwrote the user set right after sign-up.
  useEffect(() => {
    let active = true;

    const bootstrap = async () => {
      const stored = readStoredUser();
      if (stored && active) setUserState(stored);

      const session = await AuthService.getSession();
      if (active && session.authenticated && session.user) {
        setUser(session.user);
      }
    };

    bootstrap().finally(() => {
      if (active) setIsLoading(false);
    });

    return () => {
      active = false;
    };
  }, [setUser]);

  const value = useMemo<AuthContextValue>(
    () => ({ user, isLoading, setUser, refresh }),
    [user, isLoading, setUser, refresh],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
