const API_URL =
  "https://fittrackpro-49w5.onrender.com/api/nutrition";

export const getNutrition = async (userId) => {
  const response = await fetch(
    `${API_URL}/${userId}`
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch nutrition entries"
    );
  }

  return response.json();
};

export const createNutrition = async (
  nutritionData
) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(nutritionData),
  });

  if (!response.ok) {
    throw new Error(
      "Failed to create nutrition entry"
    );
  }

  return response.json();
};