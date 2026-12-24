export default function Dashboard({ events, registrations }) {
  return (
    <section>
      <div className="hero">
        <p className="eyebrow">CAMPUS EVENT PORTAL</p>
        <h1>Discover. Participate. Connect.</h1>
        <p>Manage campus events and student registrations in one place.</p>
      </div>
      <div className="stats">
        <div className="stat"><p>Total Events</p><strong>{events.length}</strong></div>
        <div className="stat"><p>Total Registrations</p><strong>{registrations.length}</strong></div>
      </div>
    </section>
  );
}
