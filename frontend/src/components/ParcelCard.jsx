const STATUS_COLORS = {
  booked: '#2563eb',             // blue
  'in-transit': '#ea580c',       // orange
  'out-for-delivery': '#9333ea', // purple
  delivered: '#16a34a',          // green
  cancelled: '#6b7280',          // grey
};

// Presentational component: only shows data, never calls the API
export default function ParcelCard({
  trackingId, destinationCity, weightKg, serviceType, status, charge, onCancel,
}) {
  return (
    <div className="card">
      <div className="card-head">
        <strong>{trackingId}</strong>
        <span className="pill" style={{ background: STATUS_COLORS[status] }}>{status}</span>
      </div>
      <p>Destination: {destinationCity}</p>
      <p>Weight: {weightKg} kg</p>
      <p>
        Service: {serviceType}
        {serviceType === 'express' && <span className="express">EXPRESS</span>}
      </p>
      <p>Charge: ₹{charge}</p>
      {status === 'booked' && (
        <button onClick={() => onCancel(trackingId)}>Cancel</button>
      )}
    </div>
  );
}
