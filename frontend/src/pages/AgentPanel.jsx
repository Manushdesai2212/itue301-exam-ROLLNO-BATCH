export default function AgentPanel() {
  return (
    <>
      <div className="page-heading">
        <h1>Agent panel</h1>
        <p>Tools and operational information for SwiftParcel agents.</p>
      </div>
      <div className="agent-grid">
        <section className="panel agent-info">
          <h2>Delivery operations</h2>
          <p>Agent status controls are available through the secure parcel API. Use tracking updates to move shipments through their delivery lifecycle.</p>
        </section>
        <aside className="panel agent-status">
          <h3>Service status</h3>
          <div className="status-row"><span>API</span><span>Operational</span></div>
          <div className="status-row"><span>Hub network</span><span>Connected</span></div>
          <div className="status-row"><span>Tracking</span><span>Active</span></div>
        </aside>
      </div>
    </>
  );
}
