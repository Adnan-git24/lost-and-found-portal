import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { authApi } from '../api/services.js';
import { clearSession, getSession, saveSession } from '../api/session.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getSession);

  const login = useCallback(async (email, password) => {
    const data = await authApi.login(email, password);
    // The API echoes the stored password back; never keep it in the browser.
    // eslint-disable-next-line no-unused-vars
    const { password: _discard, ...safeUser } = data;
    saveSession(safeUser);
    setUser(safeUser);
    return safeUser;
  }, []);

  const register = useCallback((name, email, password) => authApi.register(name, email, password), []);

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, isAdmin: user?.role === 'ADMIN', login, register, logout }),
    [user, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
