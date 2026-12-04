import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { getWorkouts } from "../services/workoutService";
import { getNutrition } from "../services/nutritionService";

function Dashboard() {
  const { user } = useAuth();

  const [workoutCount, setWorkoutCount] = useState(0);
  const [nutritionCount, setNutritionCount] = useState(0);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const workouts = await getWorkouts(user.id);
        const nutritionEntries = await getNutrition(user.id);

        setWorkoutCount(workouts.length);
        setNutritionCount(nutritionEntries.length);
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
    </main>
  );
}

export default Dashboard;