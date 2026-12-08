import { useEffect, useState } from 'react';
import ParcelCard from '../components/ParcelCard';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';

const FILTERS = ['All', 'booked', 'in-transit', 'out-for-delivery', 'delivered', 'cancelled'];

export default function MyParcelsPage() {
  const { token, logout } = useAuth();
  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');
  const [cancelError, setCancelError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const data = await api('/parcels/my', { token });
        setParcels(data.parcels);
        setError('');
      } catch (err) {
        if (err.status === 401) logout();
        else setError('Unable to load your parcels. Please try again.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [token, logout]);

  async function handleCancel(trackingId) {
    const target = parcels.find((p) => p.trackingId === trackingId);
    setCancelError('');
    try {
      const data = await api(`/parcels/${target._id}/cancel`, { method: 'PATCH', token });
      setParcels((list) => list.map((p) => (p._id === data.parcel._id ? data.parcel : p)));
    } catch (err) {
      if (err.status === 401) logout();
      else setCancelError(err.message);
    }
  }

  if (loading) return <div className="loading">Loading your parcels…</div>;
  if (error) return <p className="alert error">{error}</p>;

  const visible = filter === 'All' ? parcels : parcels.filter((p) => p.status === filter);

  return (
    <>
      <div className="parcel-toolbar">
        <div className="page-heading">
          <h1>My parcels</h1>
          <p>{parcels.length} {parcels.length === 1 ? 'shipment' : 'shipments'} in your account</p>
        </div>
        <div className="filter-field">
          <label htmlFor="status-filter">Filter by status</label>
          <select id="status-filter" className="filter-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
            {FILTERS.map((f) => <option key={f} value={f}>{f === 'All' ? 'All shipments' : f.replaceAll('-', ' ')}</option>)}
          </select>
        </div>
      </div>

      {cancelError && <p className="alert error">{cancelError}</p>}
      {visible.length === 0 ? (
        <div className="panel empty-state">
          <div className="empty-state-icon">⌁</div>
          <h3>No parcels found</h3>
          <p>Try another status filter or book a new parcel.</p>
        </div>
      ) : (
        <div className="grid">
          {visible.map((p) => <ParcelCard key={p._id} {...p} onCancel={handleCancel} />)}
        </div>
      )}
    </>
  );
}
