import { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

export function RegisterPage() {
  const navigate = useNavigate();
  const { register, loading, error } = useContext(AuthContext);
  const [role, setRole] = useState('attendee');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    // Attendee fields
    firstName: '',
    lastName: '',
    phone: '',
    company: '',
    designation: '',
    // Exhibitor fields
    companyName: '',
    companyWebsite: '',
    industryType: '',
    // Admin fields
    organizationName: '',
  });
  const [localError, setLocalError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');

    // Validate common fields
    if (!formData.email || !formData.password) {
      setLocalError('Email and password are required');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setLocalError('Passwords do not match');
      return;
    }

    // Validate role-specific fields
    if (role === 'attendee') {
      if (!formData.firstName || !formData.lastName || !formData.phone) {
        setLocalError('First name, last name, and phone are required for attendee');
        return;
      }
    } else if (role === 'exhibitor') {
      if (!formData.companyName) {
        setLocalError('Company name is required for exhibitor');
        return;
      }
    } else if (role === 'admin') {
      if (!formData.organizationName || !formData.phone) {
        setLocalError('Organization name and phone are required for admin');
        return;
      }
    }

    try {
      const registrationData = {
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        role,
      };

      if (role === 'attendee') {
        registrationData.firstName = formData.firstName;
        registrationData.lastName = formData.lastName;
        registrationData.phone = formData.phone;
        registrationData.company = formData.company;
        registrationData.designation = formData.designation;
      } else if (role === 'exhibitor') {
        registrationData.companyName = formData.companyName;
        registrationData.companyWebsite = formData.companyWebsite;
        registrationData.industryType = formData.industryType;
      } else if (role === 'admin') {
        registrationData.organizationName = formData.organizationName;
        registrationData.phone = formData.phone;
      }

      await register(registrationData);
      navigate('/');
    } catch (err) {
      setLocalError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 py-8">
      <div className="card w-96 bg-base-100 shadow-xl">
        <form onSubmit={handleSubmit} className="card-body">
          <h2 className="card-title text-center justify-center mb-4">Register</h2>

          {(error || localError) && (
            <div className="alert alert-error">
              <span>{error || localError}</span>
            </div>
          )}

          {/* Role Selection */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">I am registering as</span>
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="select select-bordered"
              disabled={loading}
            >
              <option value="attendee">Attendee</option>
              <option value="exhibitor">Exhibitor</option>
              <option value="admin">Admin/Organizer</option>
            </select>
          </div>

          {/* Common Fields */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="your@email.com"
              className="input input-bordered"
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              className="input input-bordered"
              value={formData.password}
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Confirm Password</span>
            </label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="••••••••"
              className="input input-bordered"
              value={formData.confirmPassword}
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          {/* Attendee Fields */}
          {role === 'attendee' && (
            <>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">First Name</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  placeholder="John"
                  className="input input-bordered"
                  value={formData.firstName}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Last Name</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  placeholder="Doe"
                  className="input input-bordered"
                  value={formData.lastName}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Phone</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+1234567890"
                  className="input input-bordered"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Company (Optional)</span>
                </label>
                <input
                  type="text"
                  name="company"
                  placeholder="Your Company"
                  className="input input-bordered"
                  value={formData.company}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Designation (Optional)</span>
                </label>
                <input
                  type="text"
                  name="designation"
                  placeholder="Your Designation"
                  className="input input-bordered"
                  value={formData.designation}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </>
          )}

          {/* Exhibitor Fields */}
          {role === 'exhibitor' && (
            <>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Company Name</span>
                </label>
                <input
                  type="text"
                  name="companyName"
                  placeholder="Your Company"
                  className="input input-bordered"
                  value={formData.companyName}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Website (Optional)</span>
                </label>
                <input
                  type="url"
                  name="companyWebsite"
                  placeholder="https://yourcompany.com"
                  className="input input-bordered"
                  value={formData.companyWebsite}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Industry Type (Optional)</span>
                </label>
                <input
                  type="text"
                  name="industryType"
                  placeholder="e.g., Technology, Finance"
                  className="input input-bordered"
                  value={formData.industryType}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </>
          )}

          {/* Admin Fields */}
          {role === 'admin' && (
            <>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Organization Name</span>
                </label>
                <input
                  type="text"
                  name="organizationName"
                  placeholder="Your Organization"
                  className="input input-bordered"
                  value={formData.organizationName}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Phone</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+1234567890"
                  className="input input-bordered"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </>
          )}

          <div className="form-control mt-6">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? <span className="loading loading-spinner loading-sm"></span> : 'Register'}
            </button>
          </div>

          <div className="text-center mt-4">
            <p>
              Already have an account?{' '}
              <Link to="/login" className="link link-primary">
                Login here
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
