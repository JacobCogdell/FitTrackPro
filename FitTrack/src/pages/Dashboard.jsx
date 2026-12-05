import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { getWorkouts } from "../services/workoutService";
import { getNutrition } from "../services/nutritionService";
import { getGoal } from "../services/goalService";

function Dashboard() {
  const { user } = useAuth();

  const [workoutCount, setWorkoutCount] = useState(0);
  const [nutritionCount, setNutritionCount] = useState(0);
  const [totalCalories, setTotalCalories] = useState(0);
  const [goals, setGoals] = useState({
    workoutGoal: 0,
    mealGoal: 0,
    calorieGoal: 0,
  });

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const workouts = await getWorkouts(user.id);
        const nutritionEntries = await getNutrition(user.id);
        const goalData = await getGoal(user.id);

        setWorkoutCount(workouts.length);
        setNutritionCount(nutritionEntries.length);

        const calories = nutritionEntries.reduce(
          (total, entry) => total + entry.calories,
          0
        );

        setTotalCalories(calories);

        if (goalData) { 
          setGoals(goalData);
        }
      } catch (error) {
        console.error(error);
      }
    };

    loadDashboardData();
  }, [user.id]);

  return (
    <main>
      <h1>Dashboard</h1>

      <h2>Welcome, {user.name}!</h2>

      <p>
        You have logged <strong>{workoutCount}</strong>{" "}
        workout{workoutCount !== 1 ? "s" : ""}.
      </p>
      
      <p>
        You have logged <strong>{nutritionCount}</strong>{" "}
        meal{nutritionCount !== 1 ? "s" : ""}.
      </p>

      <h3>Goal Progress</h3>

      <p>
        Workouts: {workoutCount} / {goals.workoutGoal}
      </p>

      <p>
        Meals: {nutritionCount} / {goals.mealGoal}
      </p>

      <p>
        Calories: {totalCalories} / {goals.calorieGoal}
      </p>
    </main>
  );
}

export default Dashboard;