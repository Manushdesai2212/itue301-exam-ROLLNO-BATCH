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
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api('/hubs')
      .then((data) => setHubs(data.hubs))
      .catch(() => setMessage('Unable to load hubs.'));
  }, []);

  const estimate = Number(weightKg) > 0 ? calculateCharge(weightKg, serviceType) : 0;

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    setSubmitting(true);
    try {
      const data = await api('/parcels', {
        method: 'POST', token,
        body: { originHubId, destinationCity, weightKg: Number(weightKg), serviceType },
      });
      setMessage(`Parcel booked successfully. Tracking ID: ${data.parcel.trackingId}`);
      setDestinationCity('');
      setWeightKg('');
    } catch (err) {
      if (err.status === 401) return logout();
      setMessage(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div className="page-heading">
        <h1>Book a parcel</h1>
        <p>Choose your origin, destination, and delivery speed.</p>
      </div>
      <div className="booking-layout">
        <form className="panel booking-form" onSubmit={handleSubmit}>
          <h2>Shipment details</h2>
          <p className="form-subtitle">Enter the information for this delivery.</p>
          <div className="field">
            <label htmlFor="origin">Origin hub</label>
            <select id="origin" value={originHubId} onChange={(e) => setOriginHubId(e.target.value)} required>
              <option value="">Select an operational hub</option>
              {hubs.map((hub) => (
                <option key={hub._id} value={hub._id} disabled={!hub.isOperational}>
                  {hub.name} — {hub.city}{!hub.isOperational ? ' (closed)' : ''}
                </option>
              ))}
            </select>
          </div>
          <div className="field-grid">
            <div className="field">
              <label htmlFor="destination">Destination city</label>
              <input id="destination" value={destinationCity} onChange={(e) => setDestinationCity(e.target.value)} placeholder="e.g. Ahmedabad" required />
            </div>
            <div className="field">
              <label htmlFor="weight">Weight (kg)</label>
              <input id="weight" type="number" step="0.1" min="0.1" max="30" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} placeholder="0.0" required />
            </div>
          </div>
          <div className="field">
            <label htmlFor="service">Service type</label>
            <select id="service" value={serviceType} onChange={(e) => setServiceType(e.target.value)}>
              <option value="standard">Standard — 3 to 5 working days</option>
              <option value="express">Express — 1 to 2 working days</option>
            </select>
          </div>
          <button className="primary-button" type="submit" disabled={submitting}>
            {submitting ? 'Booking…' : 'Book parcel'}
          </button>
          {message && <p className={`alert ${message.includes('successfully') ? 'success' : 'error'}`}>{message}</p>}
        </form>

        <aside className="estimate-card">
          <span>Estimated charge</span>
          <strong>₹{estimate || '—'}</strong>
          <div className="estimate-row"><span>Service</span><b>{serviceType}</b></div>
          <div className="estimate-row"><span>Weight</span><b>{weightKg || '—'} kg</b></div>
        </aside>
      </div>
    </>
  );
}
