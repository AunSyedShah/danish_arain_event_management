import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { expoAPI } from '../../services/api';

export function ExpoDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [expo, setExpo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchExpo();
  }, [id]);

  const fetchExpo = async () => {
    try {
      const response = await expoAPI.getExpoById(id);
      setExpo(response.data.expo);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch expo');
    } finally {
      setLoading(false);
    }
  };

  const handleTogglePublish = async () => {
    try {
      setActionLoading(true);
      await expoAPI.togglePublishing(id);
      fetchExpo();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update expo');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this expo?')) return;

    try {
      setActionLoading(true);
      await expoAPI.deleteExpo(id);
      navigate('/expos');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete expo');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    );
  }

  if (!expo) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Expo not found</h2>
          <Link to="/expos" className="btn btn-primary">
            Back to Expos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-100 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {error && (
          <div className="alert alert-error mb-6">
            <span>{error}</span>
          </div>
        )}

        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">{expo.title}</h1>
            <div className="flex gap-2">
              <span className={`badge ${expo.status === 'published' ? 'badge-success' : 'badge-warning'}`}>
                {expo.status}
              </span>
              <span className="badge badge-info">{expo.theme}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <Link to={`/expos/${id}/edit`} className="btn btn-sm btn-outline">
              Edit
            </Link>
            <button
              onClick={handleTogglePublish}
              className="btn btn-sm btn-primary"
              disabled={actionLoading}
            >
              {actionLoading ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : expo.status === 'published' ? (
                'Unpublish'
              ) : (
                'Publish'
              )}
            </button>
            <button
              onClick={handleDelete}
              className="btn btn-sm btn-error"
              disabled={actionLoading}
            >
              Delete
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Description */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card bg-base-200">
              <div className="card-body">
                <h2 className="card-title">Description</h2>
                <p>{expo.description}</p>
              </div>
            </div>

            {/* Location */}
            <div className="card bg-base-200">
              <div className="card-body">
                <h2 className="card-title">Location</h2>
                <div className="space-y-1 text-sm">
                  <p><span className="font-semibold">Address:</span> {expo.location.address}</p>
                  <p>
                    <span className="font-semibold">City:</span> {expo.location.city}, {expo.location.state}
                  </p>
                  <p><span className="font-semibold">Country:</span> {expo.location.country}</p>
                  <p><span className="font-semibold">Zip Code:</span> {expo.location.zipCode}</p>
                </div>
              </div>
            </div>

            {/* Booths */}
            <div className="card bg-base-200">
              <div className="card-body">
                <div className="flex justify-between items-center">
                  <h2 className="card-title">Booths ({expo.booths?.length || 0})</h2>
                  <Link to={`/expos/${id}/booths`} className="btn btn-sm btn-primary">
                    Manage Booths
                  </Link>
                </div>
                <p className="text-sm">Total Booth Space: {expo.totalBooths}</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="card bg-base-200">
              <div className="card-body">
                <h2 className="card-title text-lg">Event Details</h2>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-semibold">Start Date</p>
                    <p>{new Date(expo.startDate).toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="font-semibold">End Date</p>
                    <p>{new Date(expo.endDate).toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="font-semibold">Expected Attendees</p>
                    <p>{expo.expectedAttendees || 0} / {expo.maxAttendees}</p>
                  </div>
                  <div>
                    <p className="font-semibold">Registration Status</p>
                    <p className="capitalize">{expo.registrationOpen ? 'Open' : 'Closed'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Person */}
            {expo.contactPerson && (
              <div className="card bg-base-200">
                <div className="card-body">
                  <h2 className="card-title text-lg">Contact Person</h2>
                  <div className="space-y-1 text-sm">
                    <p><span className="font-semibold">Name:</span> {expo.contactPerson.name}</p>
                    <p><span className="font-semibold">Email:</span> {expo.contactPerson.email}</p>
                    {expo.contactPerson.phone && (
                      <p><span className="font-semibold">Phone:</span> {expo.contactPerson.phone}</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-8">
          <Link to="/expos" className="btn btn-outline">
            Back to Expos
          </Link>
        </div>
      </div>
    </div>
  );
}
