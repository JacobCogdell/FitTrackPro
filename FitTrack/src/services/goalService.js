const API_URL =
  "https://fittrackpro-49w5.onrender.com/api/goals";

export const getGoal = async (userId) => {
  const response = await fetch(
    `${API_URL}/${userId}`
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch goal"
    );
  }

  return response.json();
};

export const saveGoal = async (goalData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(goalData),
  });

  if (!response.ok) {
    throw new Error(
      "Failed to save goal"
    );
  }

  return response.json();
};