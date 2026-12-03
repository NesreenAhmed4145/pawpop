import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import * as authService from '../services/authService';
import { storage } from '../utils/storage';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => storage.getToken());
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(storage.getToken()));

  const clearSession = useCallback(() => {
    storage.removeToken();
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const restoreSession = async () => {
      if (!storage.getToken()) {
        setLoading(false);
        return;
      }
      try {
        const res = await authService.getProfile();
        if (!cancelled) setUser(res.data);
      } catch {
        if (!cancelled) clearSession();
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    restoreSession();
    return () => {
      cancelled = true;
    };
  }, [clearSession]);

  useEffect(() => {
    const handleForcedLogout = () => clearSession();
    window.addEventListener('auth:logout', handleForcedLogout);
    return () => window.removeEventListener('auth:logout', handleForcedLogout);
  }, [clearSession]);

  const login = useCallback(
    async (email, password) => {
      const res = await authService.login(email, password);
      storage.setToken(res.token);
      setToken(res.token);

      try {
        const profile = await authService.getProfile();
        setUser(profile.data);
      } catch (error) {
        clearSession();
        throw error;
      }
      return res;
    },
    [clearSession]
  );

  const register = useCallback((payload) => authService.register(payload), []);

  const logout = useCallback(() => {
    clearSession();
  }, [clearSession]);

  const refreshUser = useCallback(async () => {
    const res = await authService.getProfile();
    setUser(res.data);
    return res.data;
  }, []);

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      isAuthenticated: Boolean(token && user),
      login,
      register,
      logout,
      refreshUser
    }),
    [token, user, loading, login, register, logout, refreshUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
