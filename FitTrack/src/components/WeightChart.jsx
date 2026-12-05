import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function WeightChart({ data }) {
  const chartData = data.map((entry) => ({
    date: new Date(
      entry.weighInDate
    ).toLocaleDateString(),
    weight: entry.weight,
  }));

  return (
    <LineChart
      width={600}
      height={300}
      data={chartData}
    >
      <CartesianGrid strokeDasharray="3 3" />

      <XAxis dataKey="date" />

      <YAxis />

      <Tooltip />

      <Line
        type="monotone"
        dataKey="weight"
        stroke="#8884d8"
      />
    </LineChart>
  );
}

export default WeightChart;
