import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import {
  getGoal,
  saveGoal,
} from "../services/goalService";

function Goals() {
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    workoutGoal: 0,
    mealGoal: 0,
    calorieGoal: 0,
  });

  useEffect(() => {
    const loadGoal = async () => {
      try {
        const goal = await getGoal(user.id);

        if (goal) {
          setFormData({
            workoutGoal: goal.workoutGoal || 0,
            mealGoal: goal.mealGoal || 0,
            calorieGoal: goal.calorieGoal || 0,
          });
        }
      } catch (error) {
        console.error(error);
      }
    };

    loadGoal();
  }, [user.id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: Number(e.target.value),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await saveGoal({
        userId: user.id,
        ...formData,
      });

      alert("Goals saved successfully.");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main>
      <h1>Fitness Goals</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Workout Goal</label>
          <input
            type="number"
            name="workoutGoal"
            value={formData.workoutGoal}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Meal Goal</label>
          <input
            type="number"
            name="mealGoal"
            value={formData.mealGoal}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Calorie Goal</label>
          <input
            type="number"
            name="calorieGoal"
            value={formData.calorieGoal}
            onChange={handleChange}
          />
        </div>
        
        <button type="submit">
          Save Goals
        </button>
      </form>
    </main>
  );
}

export default Goals;