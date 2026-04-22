import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export function Navigation() {
  const { user, token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar bg-base-100 shadow-lg">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost text-xl">
          Event Management
        </Link>
      </div>
      <div className="flex-none gap-2">
        {token && user ? (
          <>
            <div className="dropdown dropdown-end">
              <button tabIndex={0} className="btn btn-ghost gap-2">
                <div className="avatar placeholder">
                  <div className="bg-primary text-primary-content rounded-full w-8">
                    <span className="text-xs">{user.firstName?.charAt(0) || user.organizationName?.charAt(0) || 'U'}</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold">
                    {user.firstName || user.organizationName || user.email}
                  </p>
                  <p className="text-xs opacity-50">{user.role}</p>
                </div>
              </button>
              <ul
                tabIndex={0}
                className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52"
              >
                <li>
                  <Link to="/profile">Profile</Link>
                </li>
                {user.role === 'admin' ? (
                  <>
                    <li>
                      <Link to="/expos">Manage Expos</Link>
                    </li>
                    <li>
                      <Link to="/booth-categories">Booth Categories</Link>
                    </li>
                    <li>
                      <Link to="/allocations">Allocations</Link>
                    </li>
                  </>
                ) : user.role === 'exhibitor' ? (
                  <>
                    <li>
                      <Link to="/my-booths">My Booths</Link>
                    </li>
                    <li>
                      <Link to="/my-allocations">My Allocations</Link>
                    </li>
                  </>
                ) : null}
                <li>
                  <a onClick={handleLogout}>Logout</a>
                </li>
              </ul>
            </div>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-primary">
              Login
            </Link>
            <Link to="/register" className="btn btn-outline">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
