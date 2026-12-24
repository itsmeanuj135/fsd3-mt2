import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Events from "./pages/Events.jsx";
import Registrations from "./pages/Registrations.jsx";
import RegistrationForm from "./components/RegistrationForm.jsx";
import { getEvents, addEvent, deleteEvent } from "./services/event.service.js";
import { getRegistrations, addRegistration } from "./services/registration.service.js";

export default function App() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const [eventData, registrationData] = await Promise.all([getEvents(), getRegistrations()]);
      setEvents(eventData);
      setRegistrations(registrationData);
      setError("");
    } catch (err) {
      setError(err.message + ". Check that the backend and MongoDB are running.");
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleAddEvent = async (data) => {
    await addEvent(data);
    await loadData();
  };

  const handleDeleteEvent = async (id) => {
    if (!window.confirm("Delete this event and its registrations?")) return;
    try {
      await deleteEvent(id);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleRegister = async (data) => {
    await addRegistration(data);
    await loadData();
  };

  return (
    <>
      <Navbar />
      <main className="container">
        {error && <p className="error notice">{error}</p>}
        <Routes>
          <Route path="/" element={<Dashboard events={events} registrations={registrations} />} />
          <Route path="/events" element={<Events events={events} onAdd={handleAddEvent} onDelete={handleDeleteEvent} />} />
          <Route path="/register" element={<RegistrationForm events={events} onRegister={handleRegister} />} />
          <Route path="/registrations" element={<Registrations registrations={registrations} />} />
        </Routes>
      </main>
      <footer>
        Campus Event Registration System | Roll No: 2500320100245 | Name: Anuj Pratap Singh
      </footer>
    </>
  );
}
