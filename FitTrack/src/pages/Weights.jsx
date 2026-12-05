import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { getWeights } from "../services/weightService";
import WeightChart from "../components/WeightChart";

function Weights() {
  const { user } = useAuth();

  const [weights, setWeights] = useState([]);

  useEffect(() => {
    const fetchWeights = async () => {
      try {
        const data = await getWeights(user.id);
        setWeights(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchWeights();
  }, [user.id]);

return (
  <main>
    <h1>Weight History</h1>

    {weights.length > 0 && (
      <Section>
        <h2>Weight Progress</h2>

        <WeightChart data={weights} />
      </Section>
    )}

    {weights.length === 0 ? (
      <p>No weight entries recorded.</p>
    ) : (
      weights.map((entry) => (
        <article key={entry._id}>
          <h3>{entry.weight} lbs</h3>

          <p>
            {new Date(
              entry.weighInDate
            ).toLocaleDateString()}
          </p>
        </article>
      ))
    )}
  </main>
);
}

export default Weights;