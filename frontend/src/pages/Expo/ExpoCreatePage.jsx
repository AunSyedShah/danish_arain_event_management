import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { expoAPI } from '../../services/api';

const themes = ['technology', 'healthcare', 'retail', 'finance', 'real-estate', 'other'];

export function ExpoCreatePage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    location: {
      address: '',
      city: '',
      state: '',
      country: '',
      zipCode: '',
    },
    theme: 'technology',
    totalBooths: 50,
    maxAttendees: 5000,
  });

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
    setError('');

    try {
      setLoading(true);
      const payload = {
        ...formData,
        totalBooths: parseInt(formData.totalBooths),
        maxAttendees: parseInt(formData.maxAttendees),
        startDate: new Date(formData.startDate).toISOString(),
        endDate: new Date(formData.endDate).toISOString(),
      };
      
      await expoAPI.createExpo(payload);
      navigate('/expos');
    } catch (err) {
      const messages = err.response?.data?.errors || [err.response?.data?.message || 'Failed to create expo'];
      setError(Array.isArray(messages) ? messages.join(', ') : messages);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-100 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <h1 className="text-3xl font-bold mb-6">Create New Expo</h1>

        {error && (
          <div className="alert alert-error mb-6">
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Expo Title *</span>
            </label>
            <input
              type="text"
              name="title"
              placeholder="e.g., Tech Summit 2026"
              className="input input-bordered"
              value={formData.title}
              onChange={handleChange}
              disabled={loading}
              required
            />
          </div>

          {/* Description */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Description *</span>
            </label>
            <textarea
              name="description"
              placeholder="Detailed description of the expo"
              className="textarea textarea-bordered h-24"
              value={formData.description}
              onChange={handleChange}
              disabled={loading}
              required
            />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Start Date *</span>
              </label>
              <input
                type="datetime-local"
                name="startDate"
                className="input input-bordered"
                value={formData.startDate}
                onChange={handleChange}
                disabled={loading}
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">End Date *</span>
              </label>
              <input
                type="datetime-local"
                name="endDate"
                className="input input-bordered"
                value={formData.endDate}
                onChange={handleChange}
                disabled={loading}
                required
              />
            </div>
          </div>

          {/* Location */}
          <div className="divider">Location</div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Address *</span>
            </label>
            <input
              type="text"
              name="location.address"
              placeholder="Street address"
              className="input input-bordered"
              value={formData.location.address}
              onChange={handleChange}
              disabled={loading}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">City *</span>
              </label>
              <input
                type="text"
                name="location.city"
                placeholder="City"
                className="input input-bordered"
                value={formData.location.city}
                onChange={handleChange}
                disabled={loading}
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">State *</span>
              </label>
              <input
                type="text"
                name="location.state"
                placeholder="State"
                className="input input-bordered"
                value={formData.location.state}
                onChange={handleChange}
                disabled={loading}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Country *</span>
              </label>
              <input
                type="text"
                name="location.country"
                placeholder="Country"
                className="input input-bordered"
                value={formData.location.country}
                onChange={handleChange}
                disabled={loading}
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Zip Code *</span>
              </label>
              <input
                type="text"
                name="location.zipCode"
                placeholder="Zip Code"
                className="input input-bordered"
                value={formData.location.zipCode}
                onChange={handleChange}
                disabled={loading}
                required
              />
            </div>
          </div>

          {/* Theme */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Theme *</span>
            </label>
            <select
              name="theme"
              className="select select-bordered"
              value={formData.theme}
              onChange={handleChange}
              disabled={loading}
              required
            >
              {themes.map((theme) => (
                <option key={theme} value={theme}>
                  {theme.charAt(0).toUpperCase() + theme.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Capacities */}
          <div className="grid grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Total Booths *</span>
              </label>
              <input
                type="number"
                name="totalBooths"
                placeholder="50"
                className="input input-bordered"
                value={formData.totalBooths}
                onChange={handleChange}
                disabled={loading}
                min="1"
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Max Attendees *</span>
              </label>
              <input
                type="number"
                name="maxAttendees"
                placeholder="5000"
                className="input input-bordered"
                value={formData.maxAttendees}
                onChange={handleChange}
                disabled={loading}
                min="1"
                required
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex gap-4 mt-8">
            <button
              type="button"
              onClick={() => navigate('/expos')}
              className="btn btn-outline flex-1"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary flex-1"
              disabled={loading}
            >
              {loading ? <span className="loading loading-spinner loading-sm"></span> : 'Create Expo'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
