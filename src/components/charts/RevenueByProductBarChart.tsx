import type { ChartData, ChartOptions } from "chart.js";
import { useMemo } from "react";
import { Bar } from "react-chartjs-2";
import { barChartDefaults } from "../../chart/chartTheme";
import type { RevenueByProductResponse } from "../../api/types";

const BG = [
  "rgba(129, 140, 248, 0.75)",
  "rgba(34, 211, 238, 0.75)",
  "rgba(52, 211, 153, 0.75)",
  "rgba(251, 191, 36, 0.75)",
  "rgba(244, 114, 182, 0.75)",
  "rgba(167, 139, 250, 0.75)",
];
const BORDER = ["#818cf8", "#22d3ee", "#34d399", "#fbbf24", "#f472b6", "#a78bfa"];

const barOptions: ChartOptions<"bar"> = {
  ...barChartDefaults,
  plugins: {
    ...barChartDefaults.plugins,
    tooltip: {
      ...barChartDefaults.plugins?.tooltip,
      callbacks: {
        label(ctx) {
          const v = ctx.parsed.y;
          if (v == null) return "";
          return ` $${Number(v).toLocaleString()}`;
        },
      },
    },
  },
  scales: {
    ...barChartDefaults.scales,
    x: {
      ...barChartDefaults.scales?.x,
      ticks: {
        ...barChartDefaults.scales?.x?.ticks,
        maxRotation: 35,
      },
    },
    y: {
      ...barChartDefaults.scales?.y,
      ticks: {
        ...barChartDefaults.scales?.y?.ticks,
        callback: (value) => "$" + Number(value).toLocaleString(),
      },
    },
  },
};

type Props = { data: RevenueByProductResponse };

export function RevenueByProductBarChart({ data }: Props) {
  const barData: ChartData<"bar"> = useMemo(() => {
    const labels = data.products.map((p) => p.name);
    const revenues = data.products.map((p) => p.revenue);
    const n = data.products.length;
    return {
      labels,
      datasets: [
        {
          label: "Revenue (USD)",
          data: revenues,
          backgroundColor: Array.from({ length: n }, (_, i) => BG[i % BG.length]),
          borderColor: Array.from({ length: n }, (_, i) => BORDER[i % BORDER.length]),
          borderWidth: 1,
          borderRadius: 8,
          borderSkipped: false,
        },
      ],
    };
  }, [data]);

  return (
    <figure className="charts-panel__figure" aria-labelledby="chart-revenue-heading">
      <div className="charts-panel__canvas">
        <Bar data={barData} options={barOptions} />
      </div>
    </figure>
  );
}
