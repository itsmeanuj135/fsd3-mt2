import EventForm from "../components/EventForm.jsx";
import EventList from "../components/EventList.jsx";

export default function Events({ events, onAdd, onDelete }) {
  return (
    <section>
      <h1>Manage Events</h1>
      <EventForm onAdd={onAdd} />
      <h2 className="section-heading">Available Events</h2>
      <EventList events={events} onDelete={onDelete} showDelete />
    </section>
  );
}
