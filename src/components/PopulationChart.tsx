"use client"

import { Bar } from "react-chartjs-2"
import { Chart, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js"
import { populationData } from "@/data/populationData"

Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend)

export default function PopulationChart() {
  const data = {
    labels: populationData.map((item) => item.country),
    datasets: [
      {
        label: "Population (in billions)",
        data: populationData.map((item) => item.population / 1_000_000_000),
        backgroundColor: "rgba(37, 99, 235, 0.7)",
        borderRadius: 8,
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        labels: {
          color: "#333",
        },
      },
    },
    scales: {
      x: {
        ticks: { color: "#333" },
      },
      y: {
        ticks: { color: "#333" },
      },
    },
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold text-blue-600 mb-4 text-center">
        Top 10 Most Populated Countries
      </h2>
      <Bar data={data} options={options} />
    </div>
  )
}
