import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { AuthProvider } from './context/AuthContext';

// ─────────────────────────────────────────────────────────────────────────────
// main.jsx — Application entry point
//
// AuthProvider wraps the entire app so any component can call useAuth()
// BACKEND: If using server-side sessions, initialize session state here
// ─────────────────────────────────────────────────────────────────────────────

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>
);
