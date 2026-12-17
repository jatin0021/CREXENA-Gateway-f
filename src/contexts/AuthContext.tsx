import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  AuthUser,
  fetchCurrentUser,
  logoutAccount,
  readStoredTokens,
  setAuthExpiredHandler,
  StoredAuthTokens,
  writeStoredTokens,
} from '../services/api';

const ADMIN_ROLES = ['SUPER_ADMIN', 'ADMIN', 'FINANCE', 'SUPPORT'];

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  isAdmin: boolean;
  completeLogin: (tokens: StoredAuthTokens, user: AuthUser) => void;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }): JSX.Element {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  const clearSessionState = useCallback(() => {
    writeStoredTokens(null);
    setUser(null);
  }, []);

  useEffect(() => {
    setAuthExpiredHandler(() => {
      setUser(null);
    });
  }, []);

  const refreshUser = useCallback(async () => {
    const tokens = readStoredTokens();
    if (!tokens?.accessToken) {
      setUser(null);
      return;
    }
    try {
      const me = await fetchCurrentUser();
      setUser(me);
    } catch {
      clearSessionState();
    }
  }, [clearSessionState]);

  useEffect(() => {
    let active = true;
    (async () => {
      const tokens = readStoredTokens();
      if (tokens?.accessToken) {
        try {
          const me = await fetchCurrentUser();
          if (active) setUser(me);
        } catch {
          if (active) clearSessionState();
        }
      }
      if (active) setIsInitializing(false);
    })();
    return () => {
      active = false;
    };
  }, [clearSessionState]);

  const completeLogin = useCallback((tokens: StoredAuthTokens, loggedInUser: AuthUser) => {
    writeStoredTokens(tokens);
    setUser(loggedInUser);
  }, []);

  const logout = useCallback(async () => {
    try {
      if (readStoredTokens()?.accessToken) {
        await logoutAccount();
      }
    } catch {
      // ignore network error during logout cleanup
    } finally {
      clearSessionState();
    }
  }, [clearSessionState]);

  const isAdmin = Boolean(user?.roles.some((r) => ADMIN_ROLES.includes(r)));

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isInitializing,
        isAdmin,
        completeLogin,
        refreshUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
