const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const getRegistrations = async () => {
  const response = await fetch(`${API}/registrations`);
  if (!response.ok) throw new Error("Unable to fetch registrations");
  return response.json();
};

export const addRegistration = async (data) => {
  const response = await fetch(`${API}/registrations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Registration failed");
  return result;
};
