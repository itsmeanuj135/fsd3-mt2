import { useState } from "react";

const initial = {
  title: "", description: "", category: "Workshop", venue: "",
  eventDate: "", maxParticipants: ""
};

export default function EventForm({ onAdd }) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await onAdd({ ...form, maxParticipants: Number(form.maxParticipants) });
      setForm(initial);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="panel form-grid" onSubmit={submit}>
      <h2 className="full">Add New Event</h2>
      <input name="title" placeholder="Event title" value={form.title} onChange={change} required />
      <select name="category" value={form.category} onChange={change}>
        <option>Workshop</option><option>Seminar</option>
        <option>Hackathon</option><option>Competition</option>
      </select>
      <input name="venue" placeholder="Venue" value={form.venue} onChange={change} required />
      <input type="date" name="eventDate" value={form.eventDate} onChange={change} required />
      <input type="number" min="1" name="maxParticipants" placeholder="Maximum participants"
        value={form.maxParticipants} onChange={change} required />
      <textarea className="full" name="description" placeholder="Description"
        value={form.description} onChange={change} required />
      {error && <p className="error full">{error}</p>}
      <button className="full">Add Event</button>
    </form>
  );
}
