import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { token, customer, role, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="topbar">
      <Link className="brand" to={token ? '/my-parcels' : '/'} aria-label="SwiftParcel home">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 7l9-4 9 4-9 4-9-4z" />
            <path d="M3 7v10l9 4 9-4V7" />
            <path d="M12 11v10" />
          </svg>
        </span>
        SwiftParcel
      </Link>

      {token && (
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/book">Book parcel</NavLink>
          <NavLink to="/my-parcels">My parcels</NavLink>
          {role === 'agent' && <NavLink to="/agent">Agent panel</NavLink>}
        </nav>
      )}

      {token ? (
        <div className="nav-user">
          <span className="avatar">{customer?.name?.charAt(0) || 'U'}</span>
          <span className="user-meta">
            <strong>{customer?.name}</strong>
            <span>{role}</span>
          </span>
          <button className="logout-button" onClick={handleLogout} title="Logout" aria-label="Logout">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 17l5-5-5-5" /><path d="M15 12H3" /><path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4" />
            </svg>
          </button>
        </div>
      ) : <span className="nav-user" />}
    </header>
  );
}
