import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { boothAPI, expoAPI } from '../../services/api';

export function BoothManagementPage() {
  const { expoId } = useParams();
  const navigate = useNavigate();
  const [booth, setBooth] = useState(null);
  const [booths, setBooths] = useState([]);
  const [categories, setCategories] = useState([]);
  const [expo, setExpo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    boothNumber: '',
    category: '',
    location: {
      zone: '',
      section: '',
      row: '',
      column: '',
      coordinates: { x: 0, y: 0 },
    },
    price: 0,
    amenities: [],
  });

  useEffect(() => {
    fetchData();
  }, [expoId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [expoRes, boothsRes, catsRes] = await Promise.all([
        expoAPI.getExpoById(expoId),
        boothAPI.getBooths(expoId),
        boothAPI.getBoothCategories(),
      ]);

      setExpo(expoRes.data.expo);
      setBooths(boothsRes.data.data);
      setCategories(catsRes.data.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('location.')) {
      const field = name.split('.')[1];
      setFormData((prev) => ({
        ...prev,
        location: { ...prev.location, [field]: value },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const payload = {
        ...formData,
        price: parseFloat(formData.price),
      };
      
      await boothAPI.createBooth(expoId, payload);
      fetchData();
      setShowForm(false);
      setFormData({
        boothNumber: '',
        category: '',
        location: { zone: '', section: '', row: '', column: '' },
        price: 0,
        amenities: [],
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create booth');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBooth = async (boothId) => {
    if (!window.confirm('Delete this booth?')) return;

    try {
      await boothAPI.deleteBooth(boothId);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete booth');
    }
  };

  if (loading && booths.length === 0) {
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

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Booth Management</h1>
          {expo && <p className="text-lg opacity-75">{expo.title}</p>}
        </div>

        {/* Add Booth Form */}
        {showForm ? (
          <div className="card bg-base-200 mb-6">
            <form onSubmit={handleSubmit} className="card-body">
              <h2 className="card-title">Add New Booth</h2>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Booth Number *</span>
                  </label>
                  <input
                    type="text"
                    name="boothNumber"
                    placeholder="e.g., A-101"
                    className="input input-bordered"
                    value={formData.boothNumber}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Category *</span>
                  </label>
                  <select
                    name="category"
                    className="select select-bordered"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat._id} value={cat._id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Zone *</span>
                  </label>
                  <input
                    type="text"
                    name="location.zone"
                    placeholder="e.g., North"
                    className="input input-bordered"
                    value={formData.location.zone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Section</span>
                  </label>
                  <input
                    type="text"
                    name="location.section"
                    placeholder="e.g., 1"
                    className="input input-bordered"
                    value={formData.location.section}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Price *</span>
                </label>
                <input
                  type="number"
                  name="price"
                  step="0.01"
                  className="input input-bordered"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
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
                  Create Booth
                </button>
              </div>
            </form>
          </div>
        ) : (
          <button onClick={() => setShowForm(true)} className="btn btn-primary mb-6">
            Add New Booth
          </button>
        )}

        {/* Booths Table */}
        {booths.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg opacity-75">No booths created yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>Booth Number</th>
                  <th>Category</th>
                  <th>Zone</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {booths.map((booth) => (
                  <tr key={booth._id}>
                    <td className="font-semibold">{booth.boothNumber}</td>
                    <td>{booth.category?.name || 'N/A'}</td>
                    <td>{booth.location.zone}</td>
                    <td>${booth.price.toFixed(2)}</td>
                    <td>
                      <span className={`badge ${booth.status === 'available' ? 'badge-success' : 'badge-warning'}`}>
                        {booth.status}
                      </span>
                    </td>
                    <td>
                      <button
                        onClick={() => handleDeleteBooth(booth._id)}
                        className="btn btn-xs btn-error"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Back Button */}
        <div className="mt-8">
          <Link to={`/expos/${expoId}`} className="btn btn-outline">
            Back to Expo
          </Link>
        </div>
      </div>
    </div>
  );
}
