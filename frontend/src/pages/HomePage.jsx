import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export function HomePage() {
  const { user, token } = useContext(AuthContext);

  if (!token) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary to-primary-focus flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-5xl font-bold mb-4">Event Management</h1>
          <p className="text-xl mb-8">Manage expos, booths, and exhibitor allocations</p>
          <div className="flex gap-4 justify-center">
            <Link to="/login" className="btn btn-lg bg-white text-primary hover:bg-gray-100">
              Login
            </Link>
            <Link to="/register" className="btn btn-lg btn-outline btn-white">
              Register
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-100 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4">Welcome, {user.firstName || user.organizationName || user.email}!</h1>
        <p className="text-lg opacity-75 mb-8">You are logged in as: {user.role}</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Browse Expos */}
          <div className="card bg-base-200 shadow-xl">
            <div className="card-body">
              <h2 className="card-title">Browse Expos</h2>
              <p>Discover and explore upcoming events and exhibitions</p>
              <div className="card-actions justify-end">
                <Link to="/expos" className="btn btn-primary">
                  View Expos
                </Link>
              </div>
            </div>
          </div>

          {/* Manage Expos */}
          {(user.role === 'admin' || user.role === 'organizer') && (
            <div className="card bg-base-200 shadow-xl">
              <div className="card-body">
                <h2 className="card-title">Manage Expos</h2>
                <p>Create and manage your expo events</p>
                <div className="card-actions justify-end">
                  <Link to="/expos/create" className="btn btn-primary">
                    Create Expo
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Manage Booths */}
          {user.role === 'admin' && (
            <div className="card bg-base-200 shadow-xl">
              <div className="card-body">
                <h2 className="card-title">Booth Management</h2>
                <p>Manage booth categories and allocations</p>
                <div className="card-actions justify-end">
                  <Link to="/allocations" className="btn btn-primary">
                    Allocations
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Profile */}
          <div className="card bg-base-200 shadow-xl">
            <div className="card-body">
              <h2 className="card-title">My Profile</h2>
              <p>View and update your profile information</p>
              <div className="card-actions justify-end">
                <Link to="/profile" className="btn btn-primary">
                  View Profile
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
