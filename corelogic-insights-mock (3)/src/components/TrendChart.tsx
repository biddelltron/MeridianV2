"use client";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend } from "chart.js";
ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend);

export default function TrendChart({ labels, seriesLabel, data }: { labels: string[]; seriesLabel: string; data: number[] }) {
  return (
    <div className="card p-4">
      <div className="mb-2 text-sm text-slate-600">{seriesLabel}</div>
      <Line
        data={{
          labels,
          datasets: [{ label: seriesLabel, data, tension: 0.3, fill: false }]
        }}
        options={{
          responsive: true,
          plugins: { legend: { display: false } },
          scales: { y: { ticks: { callback: (v) => `$${v}` } } }
        }}
      />
    </div>
  );
}