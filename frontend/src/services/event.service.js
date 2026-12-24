const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const getEvents = async () => {
  const response = await fetch(`${API}/events`);
  if (!response.ok) throw new Error("Unable to fetch events");
  return response.json();
};

export const addEvent = async (data) => {
  const response = await fetch(`${API}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Could not add event");
  return result;
};

export const deleteEvent = async (id) => {
  const response = await fetch(`${API}/events/${id}`, { method: "DELETE" });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Could not delete event");
  return result;
};
