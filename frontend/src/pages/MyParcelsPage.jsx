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
        if (err.status === 401) logout(); // ProtectedRoute then redirects to /
        else setError('Unable to load your parcels. Please try again.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [token]);

  async function handleCancel(trackingId) {
    const target = parcels.find((p) => p.trackingId === trackingId);
    setCancelError('');
    try {
      const data = await api(`/parcels/${target._id}/cancel`, { method: 'PATCH', token });
      // replace only this parcel, no re-fetch
      setParcels((list) => list.map((p) => (p._id === data.parcel._id ? data.parcel : p)));
    } catch (err) {
      if (err.status === 401) logout();
      else setCancelError(err.message);
    }
  }

  if (loading) return <p>Loading your parcels…</p>;
  if (error) return <p>{error}</p>;

  // derived at render time; the full array stays in state
  const visible = filter === 'All' ? parcels : parcels.filter((p) => p.status === filter);

  return (
    <>
      <h2>My Parcels</h2>
      <p>
        Status:{' '}
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          {FILTERS.map((f) => <option key={f}>{f}</option>)}
        </select>
      </p>
      {cancelError && <p>{cancelError}</p>}
      {visible.length === 0 && <p>No parcels found.</p>}
      <div className="grid">
        {visible.map((p) => <ParcelCard key={p._id} {...p} onCancel={handleCancel} />)}
      </div>
    </>
  );
}
