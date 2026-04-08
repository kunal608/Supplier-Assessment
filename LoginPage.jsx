import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

/**
 * LOGIN PAGE
 * ----------
 * Two modes: 'login' and 'signup'.
 * Toggled via the "Don't have an account? Create one" link.
 */
// onLogin is optional — App.jsx automatically switches pages when user state changes via AuthContext
export default function LoginPage({ onLogin }) {
  const { login, register, authLoading } = useAuth();
  const [mode, setMode] = useState('login'); // 'login' | 'signup'

  // Login state
  const [lgUser, setLgUser] = useState('');
  const [lgPass, setLgPass] = useState('');

  // Signup state
  const [suCompany, setSuCompany] = useState('');
  const [suUser, setSuUser] = useState('');
  const [suEmail, setSuEmail] = useState('');
  const [suPass, setSuPass] = useState('');
  const [suConfirm, setSuConfirm] = useState('');

  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  function switchMode(m) {
    setMode(m);
    setError('');
  }

  async function handleLogin(e) {
    e.preventDefault();
    setError('');
    if (!lgUser.trim() || !lgPass.trim()) { setError('Please enter both username and password.'); return; }
    setBusy(true);
    const res = await login(lgUser.trim(), lgPass);
    setBusy(false);
    // App.jsx re-renders automatically when user state changes in AuthContext
    if (!res.ok) { setError(res.message); }
  }

  async function handleSignup(e) {
    e.preventDefault();
    setError('');
    if (!suUser.trim() || !suPass || !suConfirm) { setError('Please fill in all required fields.'); return; }
    if (suUser.trim().length < 4) { setError('Username must be at least 4 characters.'); return; }
    if (suPass.length < 6) { setError('Password must be at least 6 characters.'); return; }
    if (suPass !== suConfirm) { setError('Passwords do not match.'); return; }
    setBusy(true);
    const res = await register(suUser.trim(), suPass, suCompany.trim(), suEmail.trim());
    setBusy(false);
    // App.jsx re-renders automatically when user state changes in AuthContext
    if (!res.ok) { setError(res.message); }
  }

  if (authLoading) return null;

  return (
    <div className="login-page">
      <div className="login-bg" />
      <div className="login-container">
        <div className="login-card">

          {/* Logo */}
          <div className="login-logo">
            <div className="login-logo-icon">&#9881;</div>
            <h1>BRSR Core</h1>
            <p className="login-subtitle">Supplier ESG Assessment Portal</p>
          </div>

          {/* ── LOGIN FORM ── */}
          {mode === 'login' && (
            <form onSubmit={handleLogin} noValidate>
              <div className="login-field">
                <label>Username</label>
                <input
                  type="text"
                  placeholder="Enter your username"
                  value={lgUser}
                  onChange={e => setLgUser(e.target.value)}
                  autoFocus
                />
              </div>
              <div className="login-field">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={lgPass}
                  onChange={e => setLgPass(e.target.value)}
                />
              </div>

              {error && <div className="login-error">{error}</div>}

              <button type="submit" className="login-btn" disabled={busy}>
                {busy ? 'Signing in…' : 'Sign In'}
              </button>

              <div className="login-divider"><span>or</span></div>

              <button type="button" className="create-account-link" onClick={() => switchMode('signup')}>
                Don't have an account? Create one
              </button>
            </form>
          )}

          {/* ── SIGN UP FORM ── */}
          {mode === 'signup' && (
            <form onSubmit={handleSignup} noValidate>
              <div className="login-field">
                <label>Company / Supplier Name</label>
                <input
                  type="text"
                  placeholder="Enter your company name"
                  value={suCompany}
                  onChange={e => setSuCompany(e.target.value)}
                  autoFocus
                />
              </div>
              <div className="login-field">
                <label>Username <span className="required">*</span></label>
                <input
                  type="text"
                  placeholder="Choose a username (min. 4 characters)"
                  value={suUser}
                  onChange={e => setSuUser(e.target.value)}
                />
              </div>
              <div className="login-field">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="email@company.com"
                  value={suEmail}
                  onChange={e => setSuEmail(e.target.value)}
                />
              </div>
              <div className="login-field">
                <label>Password <span className="required">*</span></label>
                <input
                  type="password"
                  placeholder="Create a password (min. 6 characters)"
                  value={suPass}
                  onChange={e => setSuPass(e.target.value)}
                />
              </div>
              <div className="login-field">
                <label>Confirm Password <span className="required">*</span></label>
                <input
                  type="password"
                  placeholder="Re-enter your password"
                  value={suConfirm}
                  onChange={e => setSuConfirm(e.target.value)}
                />
              </div>

              {error && <div className="login-error">{error}</div>}

              <button type="submit" className="login-btn" disabled={busy}>
                {busy ? 'Creating account…' : 'Create Account'}
              </button>

              <div style={{ textAlign: 'center', marginTop: 16, fontSize: '0.85rem', color: 'var(--text-light)' }}>
                Already have an account?{' '}
                <button type="button" className="back-to-login" onClick={() => switchMode('login')}>
                  Sign in
                </button>
              </div>
            </form>
          )}
        </div>

        <p className="login-footer-txt">
          Reasonable Assurance &middot; BRSR Core Disclosures &middot; SEBI Compliant
        </p>
      </div>
    </div>
  );
}
