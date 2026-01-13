// src/components/ProgressTracker.js
import React from "react";
import { Button } from "react-bootstrap";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const ProgressTracker = ({ progress, setProgress, back }) => {
  const handleWeightChange = (e) => {
    const newWeight = Number(e.target.value);

    setProgress((prev) => ({
      ...prev,
      weight: newWeight,
      history: [
        ...prev.history,
        {
          type: "Weight",
          weight: newWeight,
          caloriesBurned: prev.caloriesBurned,
          date: new Date().toLocaleString(),
        },
      ],
    }));
  };

  // Prepare data for charts
  const dates = progress.history.map((entry) => entry.date);
  const weights = progress.history.map((entry) => entry.weight);
  const calories = progress.history.map((entry) => entry.caloriesBurned ?? 0);

  const weightData = {
    labels: dates,
    datasets: [
      {
        label: "Weight (kg)",
        data: weights,
        fill: false,
        borderColor: "blue",
        tension: 0.3, // ✅ curve smoothing
      },
    ],
  };

  const caloriesData = {
    labels: dates,
    datasets: [
      {
        label: "Calories Burned",
        data: calories,
        fill: false,
        borderColor: "red",
        tension: 0.3, // ✅ curve smoothing
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
    },
  };

  return (
    <div className="p-4">
      <Button variant="secondary" className="mb-3" onClick={back}>
        ← Back
      </Button>

      <h3>Your Progress</h3>

      <div className="mb-3">
        <label>Current Weight (kg): </label>
        <input
          type="number"
          value={progress.weight}
          onChange={handleWeightChange}
          className="form-control w-25"
        />
      </div>

      <p>Calories Burned: {progress.caloriesBurned}</p>
      <p>Meals Logged: {progress.mealsLogged}</p>

      <div className="mt-5">
        <h5>Weight Progress Over Time</h5>
        <Line data={weightData} options={options} />
      </div>

      <div className="mt-5">
        <h5>Calories Burned Over Time</h5>
        <Line data={caloriesData} options={options} />
      </div>
    </div>
  );
};

export default ProgressTracker;
