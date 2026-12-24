import { useState } from "react";

const initial = {
  studentName: "", rollNumber: "", email: "", department: "", eventId: ""
};

export default function RegistrationForm({ events, onRegister }) {
  const [form, setForm] = useState(initial);
  const [message, setMessage] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      await onRegister(form);
      setMessage("Registration successful!");
      setForm(initial);
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <form className="panel form-grid" onSubmit={submit}>
      <h2 className="full">Student Registration</h2>
      <input name="studentName" placeholder="Student name" value={form.studentName} onChange={change} required />
      <input name="rollNumber" placeholder="Roll number" value={form.rollNumber} onChange={change} required />
      <input type="email" name="email" placeholder="Email" value={form.email} onChange={change} required />
      <input name="department" placeholder="Department (e.g. CSE)" value={form.department} onChange={change} required />
      <select className="full" name="eventId" value={form.eventId} onChange={change} required>
        <option value="">Select an event</option>
        {events.map((event) => <option key={event._id} value={event._id}>{event.title}</option>)}
      </select>
      {message && <p className="full">{message}</p>}
      <button className="full" disabled={!events.length}>Register Student</button>
    </form>
  );
}
