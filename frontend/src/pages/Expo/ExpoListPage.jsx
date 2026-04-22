import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { expoAPI } from '../../services/api';

export function ExpoListPage() {
  const [expos, setExpos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchExpos();
  }, [page, search]);

  const fetchExpos = async () => {
    try {
      setLoading(true);
      const response = await expoAPI.getExpos({
        page,
        limit: 10,
        search,
      });
      setExpos(response.data.data);
      setTotalPages(response.data.pagination.pages);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch expos');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
  };

  if (loading && expos.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-100 py-8">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Events & Expos</h1>
          <Link to="/expos/create" className="btn btn-primary">
            Create Expo
          </Link>
        </div>

        {error && (
          <div className="alert alert-error mb-6">
            <span>{error}</span>
          </div>
        )}

        {/* Search */}
        <form onSubmit={handleSearch} className="mb-6">
          <div className="join w-full">
            <input
              type="text"
              placeholder="Search expos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input input-bordered join-item flex-1"
            />
            <button type="submit" className="btn btn-primary join-item">
              Search
            </button>
          </div>
        </form>

        {/* Expo Grid */}
        {expos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-gray-500">No expos found</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {expos.map((expo) => (
                <div key={expo._id} className="card bg-base-200 shadow-xl">
                  <div className="card-body">
                    <h2 className="card-title">{expo.title}</h2>
                    <p className="text-sm opacity-75">{expo.description.substring(0, 100)}...</p>
                    <div className="divider my-2"></div>
                    <div className="space-y-2 text-sm">
                      <p>
                        <span className="font-semibold">Date:</span>{' '}
                        {new Date(expo.startDate).toLocaleDateString()} -{' '}
                        {new Date(expo.endDate).toLocaleDateString()}
                      </p>
                      <p>
                        <span className="font-semibold">Location:</span> {expo.location.city}
                      </p>
                      <p>
                        <span className="font-semibold">Booths:</span> {expo.totalBooths}
                      </p>
                      <p>
                        <span className="font-semibold">Status:</span>{' '}
                        <span className={`badge ${expo.status === 'published' ? 'badge-success' : 'badge-warning'}`}>
                          {expo.status}
                        </span>
                      </p>
                    </div>
                    <div className="card-actions justify-end mt-4">
                      <Link to={`/expos/${expo._id}`} className="btn btn-sm btn-primary">
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center gap-2 mt-8">
              <button
                className="btn"
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
              >
                Previous
              </button>
              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    className={`btn ${page === p ? 'btn-active' : ''}`}
                    onClick={() => setPage(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <button
                className="btn"
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
