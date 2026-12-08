const STATUS_COLORS = {
  booked: '#2563eb',
  'in-transit': '#ea580c',
  'out-for-delivery': '#9333ea',
  delivered: '#16a34a',
  cancelled: '#6b7280',
};

// Presentational component: only shows data, never calls the API
export default function ParcelCard({
  trackingId, destinationCity, weightKg, serviceType, status, charge, onCancel,
}) {
  return (
    <article className="panel card">
      <div className="card-head">
        <div className="tracking-id">
          Tracking ID
          <strong>{trackingId}</strong>
        </div>
        <span className="pill" style={{ background: STATUS_COLORS[status] }}>{status.replaceAll('-', ' ')}</span>
      </div>

      <div className="card-route">
        <span className="route-dot" />
        <span className="route-line" />
        <span className="route-city">{destinationCity}</span>
      </div>

      <div className="card-details">
        <div className="detail">
          <span>Weight</span>
          <strong>{weightKg} kg</strong>
        </div>
        <div className="detail">
          <span>Service</span>
          <strong>{serviceType}{serviceType === 'express' && <span className="express">Express</span>}</strong>
        </div>
        <div className="detail">
          <span>Charge</span>
          <strong>₹{charge}</strong>
        </div>
        <div className="detail">
          <span>Status</span>
          <strong>{status.replaceAll('-', ' ')}</strong>
        </div>
      </div>

      {status === 'booked' && (
        <button className="cancel-button" onClick={() => onCancel(trackingId)}>Cancel booking</button>
      )}
    </article>
  );
}
