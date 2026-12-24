const API_URL =
  `${import.meta.env.VITE_API_BASE_URL}/registrations`;

export const getRegistrations = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch registrations");
  }

  return response.json();
};

export const addRegistration = async (student) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });

  const data = await response.json();

  if (!response.ok) throw new Error(data.message);

  return data;
};