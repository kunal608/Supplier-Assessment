import { useAuth } from '../context/AuthContext';

export default function Header({ progress }) {
  const { user, logout } = useAuth();
  const pct = Math.round(progress);

  return (
    <div className="header">
      <div className="header-inner">
        <h1>
          <span className="icon">&#9881;</span>
          BRSR Core - Supplier ESG Assessment
        </h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span className="header-badge">Reasonable Assurance</span>
          <span className="header-badge">{pct}% Complete</span>
          {user && (
            <button
              className="header-badge"
              onClick={logout}
              style={{ cursor: 'pointer', border: 'none', background: 'rgba(255,255,255,0.15)' }}
            >
              {user.companyName} &nbsp;&#8594; Logout
            </button>
          )}
        </div>
      </div>
      <div className="progress-bar-container">
        <div className="progress-bar" style={{ width: pct + '%' }} />
      </div>
    </div>
  );
}
