import { useEffect, useState } from "react";
import { getNutrition } from "../services/nutritionService";
import { useAuth } from "../contexts/AuthContext";

function Nutrition() {
  const { user } = useAuth();

  const [nutritionEntries, setNutritionEntries] =
    useState([]);

  useEffect(() => {
    const fetchNutrition = async () => {
      try {
        const data = await getNutrition(user.id);
        setNutritionEntries(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchNutrition();
  }, [user.id]);

  return (
    <main>
      <h1>Nutrition History</h1>

      {nutritionEntries.length === 0 ? (
        <p>No meals logged yet.</p>
      ) : (
        nutritionEntries.map((entry) => (
          <article key={entry._id}>
            <h3>{entry.mealName}</h3>

            <p>
              {new Date(
                entry.mealDateTime
              ).toLocaleString()}
            </p>

            <p>
              Calories: {entry.calories}
            </p>

            <p>
              Protein: {entry.protein}g
            </p>

            <p>
              Carbohydrates: {entry.carbohydrates}g
            </p>

            <p>
              Fats: {entry.fats}g
            </p>
          </article>
        ))
      )}
    </main>
  );
}

export default Nutrition;