import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { createWeight } from "../services/weightService";

function AddWeight() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    userId: user.id,
    weight: "",
    weighInDate: "",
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
      await createWeight(formData);

      navigate("/weights");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main>
      <h1>Add Weight Entry</h1>

      <form onSubmit={handleSubmit}>
        <label>Weight</label>
        <input
          type="number"
          step="0.1"
          min="0"
          name="weight"
          value={formData.weight}
          onChange={handleChange}
          required
        />

        <label>Date</label>
        <input
          type="date"
          name="weighInDate"
          value={formData.weighInDate}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Save Weight
        </button>
      </form>
    </main>
  );
}

export default AddWeight;