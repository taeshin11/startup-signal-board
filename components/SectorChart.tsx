"use client";
import { Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

interface Sector {
  name: string;
  totalFunding2024: number;
  color: string;
}

interface Props {
  sectors: Sector[];
  type?: "doughnut" | "bar";
}

export default function SectorChart({ sectors, type = "doughnut" }: Props) {
  const data = {
    labels: sectors.map((s) => s.name),
    datasets: [
      {
        data: sectors.map((s) => s.totalFunding2024),
        backgroundColor: sectors.map((s) => s.color + "cc"),
        borderColor: sectors.map((s) => s.color),
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          padding: 16,
          font: { size: 11 },
          color: "#4b5563",
        },
      },
      tooltip: {
        callbacks: {
          label: (ctx: { dataset: { data: number[] }; dataIndex: number; label: string }) => {
            const val = ctx.dataset.data[ctx.dataIndex];
            return ` ${ctx.label}: $${(val / 1000).toFixed(1)}B`;
          },
        },
      },
    },
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: "y" as const,
    plugins: {
      legend: { display: false },
      title: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx: { dataIndex: number; label: string }) => {
            const val = data.datasets[0].data[ctx.dataIndex];
            return ` ${ctx.label}: $${((val as number) / 1000).toFixed(1)}B`;
          },
        },
      },
    },
    scales: {
      x: {
        ticks: {
          callback: (value: number | string) =>
            typeof value === "number" ? `$${(value / 1000).toFixed(0)}B` : value,
          font: { size: 10 },
          color: "#6b7280",
        },
        grid: { color: "#f3e8ff" },
      },
      y: {
        ticks: { font: { size: 11 }, color: "#374151" },
        grid: { display: false },
      },
    },
  };

  return (
    <div style={{ height: type === "doughnut" ? "320px" : "280px" }}>
      {type === "doughnut" ? (
        <Doughnut data={data} options={options} />
      ) : (
        <Bar data={data} options={barOptions} />
      )}
    </div>
  );
}
