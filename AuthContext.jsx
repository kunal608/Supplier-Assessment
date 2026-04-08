import { createContext, useContext, useState, useEffect } from 'react';

/**
 * AUTH CONTEXT
 * ------------
 * Currently uses localStorage for mock auth.
 * BACKEND INTEGRATION: Replace login() and register() with real API calls:
 *   POST /api/auth/login    { username, password } → { token, user }
 *   POST /api/auth/register { username, password, companyName, email } → { token, user }
 *   POST /api/auth/logout
 * Store the JWT token in an httpOnly cookie or secure storage.
 */

const AuthContext = createContext(null);

// ── Seed users (remove when backend is connected) ──
const SEED_USERS = [
  { id: 'SUP001', username: 'demo', password: 'demo123', companyName: 'Demo Supplier Pvt Ltd', email: 'demo@supplier.com' },
];
const USERS_KEY = 'brsr_users';
const SESSION_KEY = 'brsr_session';

function getUsers() {
  try {
    const stored = localStorage.getItem(USERS_KEY);
    return stored ? [...SEED_USERS, ...JSON.parse(stored)] : [...SEED_USERS];
  } catch { return [...SEED_USERS]; }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Restore session on mount
  useEffect(() => {
    try {
      const s = localStorage.getItem(SESSION_KEY);
      if (s) setUser(JSON.parse(s));
    } catch { /* ignore */ }
    setAuthLoading(false);
  }, []);

  // BACKEND: replace body with → POST /api/auth/login
  async function login(username, password) {
    const found = getUsers().find(u => u.username === username && u.password === password);
    if (!found) return { ok: false, message: 'Invalid username or password.' };
    const session = { id: found.id, username: found.username, companyName: found.companyName, email: found.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
    return { ok: true };
  }

  // BACKEND: replace body with → POST /api/auth/register
  async function register(username, password, companyName, email) {
    const all = getUsers();
    if (all.find(u => u.username.toLowerCase() === username.toLowerCase()))
      return { ok: false, message: 'Username already taken. Please choose another.' };
    const newUser = { id: 'SUP' + Date.now(), username, password, companyName: companyName || username, email };
    try {
      const stored = localStorage.getItem(USERS_KEY);
      const arr = stored ? JSON.parse(stored) : [];
      arr.push(newUser);
      localStorage.setItem(USERS_KEY, JSON.stringify(arr));
    } catch { /* ignore */ }
    const session = { id: newUser.id, username: newUser.username, companyName: newUser.companyName, email: newUser.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
    return { ok: true };
  }

  // BACKEND: replace body with → POST /api/auth/logout
  function logout() {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, authLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
