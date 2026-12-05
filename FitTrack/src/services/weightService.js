const API_URL =
  "https://fittrackpro-49w5.onrender.com/api/weights";

export const getWeights = async (userId) => {
  const response = await fetch(
    `${API_URL}/${userId}`
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch weights"
    );
  }

  return response.json();
};

export const createWeight = async (
  weightData
) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(weightData),
  });

  if (!response.ok) {
    throw new Error(
      "Failed to create weight entry"
    );
  }

  return response.json();
};