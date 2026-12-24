export default function EventList({ events, onDelete, showDelete = false }) {
  if (!events.length) return <p className="empty">No events available yet.</p>;

  return (
    <div className="cards">
      {events.map((event) => (
        <article className="event-card" key={event._id}>
          <span className="tag">{event.category}</span>
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <p><b>Venue:</b> {event.venue}</p>
          <p><b>Date:</b> {new Date(event.eventDate).toLocaleDateString()}</p>
          <p><b>Seats:</b> {event.maxParticipants}</p>
          {showDelete && <button className="danger" onClick={() => onDelete(event._id)}>Delete</button>}
        </article>
      ))}
    </div>
  );
}
