import { useState } from "react";
import { createNutrition } from "../services/nutritionService";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

function AddNutrition() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    userId: user.id,
    mealName: "",
    mealDateTime: "",
    calories: "",
    protein: "",
    carbohydrates: "",
    fats: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createNutrition(formData);

      navigate("/nutrition");

      setFormData({
        userId: user.id,
        mealName: "",
        mealDateTime: "",
        calories: "",
        protein: "",
        carbohydrates: "",
        fats: "",
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main>
      <h1>Add Meal</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="mealName"
          placeholder="Meal Name"
          value={formData.mealName}
          onChange={handleChange}
          required
        />

        <input
          type="datetime-local"
          name="mealDateTime"
          value={formData.mealDateTime}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="calories"
          placeholder="Calories"
          value={formData.calories}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="protein"
          placeholder="Protein (g)"
          value={formData.protein}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="carbohydrates"
          placeholder="Carbohydrates (g)"
          value={formData.carbohydrates}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="fats"
          placeholder="Fats (g)"
          value={formData.fats}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Save Meal
        </button>
      </form>
    </main>
  );
}

export default AddNutrition;