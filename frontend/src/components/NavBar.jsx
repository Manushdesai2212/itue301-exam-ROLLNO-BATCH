import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { token, customer, role, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <nav>
      <strong>SwiftParcel</strong>
      <Link to="/">Login</Link>
      <Link to="/book">Book Parcel</Link>
      <Link to="/my-parcels">My Parcels</Link>
      <Link to="/agent">Agent Panel</Link>
      {token && (
        <span className="user">
          {customer.name} ({role}) <button onClick={handleLogout}>Logout</button>
        </span>
      )}
    </nav>
  );
}
