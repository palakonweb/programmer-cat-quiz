// ScoreChart.jsx
import React from "react";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS, // ✅ Yeh line bohot important hai
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

// ✅ Register all required chart elements
ChartJS.register(ArcElement, Tooltip, Legend);

const ScoreChart = ({ score, totalQuestions }) => {
  const data = {
    labels: ["Correct", "Incorrect"],
    datasets: [
      {
        data: [score, totalQuestions - score],
        backgroundColor: ["#4caf50", "#f44336"],
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "bottom" },
    },
  };

  return <Doughnut data={data} options={options} />;
};

export default ScoreChart;
