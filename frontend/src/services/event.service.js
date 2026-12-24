const API_URL = `${import.meta.env.VITE_API_BASE_URL}/events`;

export const getEvents = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error("Failed to fetch events");
  return response.json();
};

export const addEvent = async (event) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(event),
  });

  const data = await response.json();

  if (!response.ok) throw new Error(data.message);

  return data;
};

export const deleteEvent = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  const data = await response.json();

  if (!response.ok) throw new Error(data.message);

  return data;
};