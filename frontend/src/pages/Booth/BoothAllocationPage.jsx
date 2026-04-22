import { useState, useEffect, useContext } from 'react';
import { allocationAPI, boothAPI, expoAPI } from '../../services/api';
import { AuthContext } from '../../context/AuthContext';

export function BoothAllocationPage() {
  const { user } = useContext(AuthContext);
  const [allocations, setAllocations] = useState([]);
  const [booths, setBooths] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    expoId: '',
    boothId: '',
    exhibitorId: '',
    paymentStatus: 'pending',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const params = user.role === 'admin' ? {} : { exhibitorId: user._id };
      const response = await allocationAPI.getAllocations(params);
      setAllocations(response.data.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch allocations');
    } finally {
      setLoading(false);
    }
  };

  const handleExpoChange = async (expoId) => {
    setFormData((prev) => ({ ...prev, expoId, boothId: '' }));
    if (!expoId) return;

    try {
      const response = await boothAPI.getBooths(expoId, { status: 'available' });
      setBooths(response.data.data);
    } catch (err) {
      setError('Failed to load booths for this expo');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await allocationAPI.allocateBooth(formData);
      fetchData();
      setShowForm(false);
      setFormData({
        expoId: '',
        boothId: '',
        exhibitorId: '',
        paymentStatus: 'pending',
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to allocate booth');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (allocationId, newStatus) => {
    try {
      await allocationAPI.updateAllocationStatus(allocationId, newStatus);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status');
    }
  };

  if (loading && allocations.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-100 py-8">
      <div className="container mx-auto px-4">
        {error && (
          <div className="alert alert-error mb-6">
            <span>{error}</span>
          </div>
        )}

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Booth Allocations</h1>
          {user.role === 'admin' && (
            <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
              {showForm ? 'Cancel' : 'New Allocation'}
            </button>
          )}
        </div>

        {/* Allocation Form */}
        {showForm && user.role === 'admin' && (
          <div className="card bg-base-200 mb-6">
            <form onSubmit={handleSubmit} className="card-body">
              <h2 className="card-title">Allocate Booth</h2>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Expo *</span>
                </label>
                <select
                  name="expoId"
                  className="select select-bordered"
                  value={formData.expoId}
                  onChange={(e) => handleExpoChange(e.target.value)}
                  required
                >
                  <option value="">Select expo</option>
                  {/* You would fetch expos here */}
                </select>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Booth *</span>
                </label>
                <select
                  name="boothId"
                  className="select select-bordered"
                  value={formData.boothId}
                  onChange={(e) => setFormData((prev) => ({ ...prev, boothId: e.target.value }))}
                  disabled={!formData.expoId}
                  required
                >
                  <option value="">Select booth</option>
                  {booths.map((booth) => (
                    <option key={booth._id} value={booth._id}>
                      {booth.boothNumber} - ${booth.price}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Exhibitor ID *</span>
                </label>
                <input
                  type="text"
                  name="exhibitorId"
                  placeholder="Enter exhibitor ID"
                  className="input input-bordered"
                  value={formData.exhibitorId}
                  onChange={(e) => setFormData((prev) => ({ ...prev, exhibitorId: e.target.value }))}
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Payment Status</span>
                </label>
                <select
                  name="paymentStatus"
                  className="select select-bordered"
                  value={formData.paymentStatus}
                  onChange={(e) => setFormData((prev) => ({ ...prev, paymentStatus: e.target.value }))}
                >
                  <option value="pending">Pending</option>
                  <option value="partial">Partial</option>
                  <option value="paid">Paid</option>
                </select>
              </div>

              <div className="flex gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Allocate Booth
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Allocations Table */}
        {allocations.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg opacity-75">No allocations yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>Booth</th>
                  <th>Expo</th>
                  <th>Exhibitor</th>
                  <th>Status</th>
                  <th>Payment</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {allocations.map((alloc) => (
                  <tr key={alloc._id}>
                    <td>{alloc.booth?.boothNumber}</td>
                    <td>{alloc.expo?.title}</td>
                    <td>{alloc.exhibitor?.companyName || alloc.exhibitor?.email}</td>
                    <td>
                      <span className={`badge ${alloc.status === 'confirmed' ? 'badge-success' : 'badge-warning'}`}>
                        {alloc.status}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${alloc.paymentStatus === 'paid' ? 'badge-success' : 'badge-warning'}`}>
                        {alloc.paymentStatus}
                      </span>
                    </td>
                    <td>
                      {user.role === 'admin' && (
                        <select
                          value={alloc.status}
                          onChange={(e) => handleStatusChange(alloc._id, e.target.value)}
                          className="select select-bordered select-xs"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="active">Active</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
