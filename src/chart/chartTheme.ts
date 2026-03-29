import type { ChartOptions } from "chart.js";

const grid = "rgba(255, 255, 255, 0.08)";
const tickColor = "#8b919d";
const legendColor = "#b0b5c1";

const sharedPlugins = {
  legend: {
    display: true,
    labels: {
      color: legendColor,
      boxWidth: 12,
      boxHeight: 12,
      padding: 16,
      font: { size: 12, family: "'Plus Jakarta Sans', system-ui, sans-serif" },
    },
  },
  tooltip: {
    backgroundColor: "rgba(26, 29, 40, 0.96)",
    titleColor: "#f4f4f5",
    bodyColor: legendColor,
    borderColor: "rgba(255, 255, 255, 0.1)",
    borderWidth: 1,
    padding: 12,
    cornerRadius: 10,
    titleFont: { size: 13, weight: "bold" as const },
    bodyFont: { size: 12, family: "'JetBrains Mono', monospace" },
  },
};

const sharedScalesXY = {
  x: {
    grid: { color: grid },
    ticks: {
      color: tickColor,
      maxRotation: 45,
      minRotation: 0,
      autoSkip: true,
      maxTicksLimit: 12,
    },
    border: { display: false },
  },
  y: {
    grid: { color: grid },
    ticks: { color: tickColor },
    border: { display: false },
  },
};

export const lineChartDefaults: ChartOptions<"line"> = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: "index", intersect: false },
  plugins: sharedPlugins,
  scales: sharedScalesXY,
};

export const barChartDefaults: ChartOptions<"bar"> = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: "index", intersect: false },
  plugins: sharedPlugins,
  scales: sharedScalesXY,
};
