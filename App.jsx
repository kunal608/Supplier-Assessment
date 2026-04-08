import { useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import QuestionnairePage from './pages/QuestionnairePage';

// ─────────────────────────────────────────────────────────────────────────────
// App.jsx — Top-level routing (state-based, no React Router)
//
// BACKEND: Replace the auth check with a real session validation:
//   e.g., useEffect(() => fetch('/api/me').then(...), [])
//   Then render the appropriate page based on authentication state
// ─────────────────────────────────────────────────────────────────────────────

export default function App() {
  const { user, authLoading } = useAuth();

  // Show nothing while we restore auth from storage (prevents flash)
  if (authLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg)',
        color: 'var(--text-light)',
        fontFamily: 'Inter, sans-serif',
        fontSize: '1rem'
      }}>
        Loading...
      </div>
    );
  }

  // If not logged in → show login/signup page
  if (!user) {
    return <LoginPage />;
  }

  // If logged in → show the questionnaire
  return <QuestionnairePage />;
}
