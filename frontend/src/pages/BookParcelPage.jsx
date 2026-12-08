import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { calculateCharge } from '../utils/charge';
import { api } from '../api';

export default function BookParcelPage() {
  const { token, logout } = useAuth();
  const [hubs, setHubs] = useState([]);
  const [originHubId, setOriginHubId] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [serviceType, setServiceType] = useState('standard');
  const [message, setMessage] = useState('');

  useEffect(() => {
    api('/hubs')
      .then((data) => setHubs(data.hubs))
      .catch(() => setMessage('Unable to load hubs.'));
  }, []);

  // derived during render, not stored in state
  const estimate = Number(weightKg) > 0 ? calculateCharge(weightKg, serviceType) : '___';

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    try {
      const data = await api('/parcels', {
        method: 'POST',
        token,
        body: { originHubId, destinationCity, weightKg: Number(weightKg), serviceType },
      });
      setMessage(`Parcel booked! Tracking ID: ${data.parcel.trackingId}`);
    } catch (err) {
      if (err.status === 401) return logout(); // ProtectedRoute then redirects to /
      setMessage(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Book a Parcel</h2>
      <label>Origin hub
        <select value={originHubId} onChange={(e) => setOriginHubId(e.target.value)} required>
          <option value="">Select hub</option>
          {hubs.map((hub) => (
            <option key={hub._id} value={hub._id}>
              {hub.name}{!hub.isOperational && ' (closed)'}
            </option>
          ))}
        </select>
      </label>
      <label>Destination city
        <input value={destinationCity} onChange={(e) => setDestinationCity(e.target.value)} required />
      </label>
      <label>Weight (kg)
        <input type="number" step="0.1" min="0.1" max="30" value={weightKg}
          onChange={(e) => setWeightKg(e.target.value)} required />
      </label>
      <label>Service type
        <select value={serviceType} onChange={(e) => setServiceType(e.target.value)}>
          <option value="standard">standard</option>
          <option value="express">express</option>
        </select>
      </label>
      <p><strong>Estimated charge: ₹{estimate}</strong></p>
      <button type="submit">Book</button>
      {message && <p>{message}</p>}
    </form>
  );
}
