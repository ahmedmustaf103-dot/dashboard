import type { ChartData, ChartOptions } from "chart.js";
import { useMemo } from "react";
import { Line } from "react-chartjs-2";
import { lineChartDefaults } from "../../chart/chartTheme";
import type { DailyActiveUsersResponse } from "../../api/types";

const lineOptions: ChartOptions<"line"> = {
  ...lineChartDefaults,
  plugins: {
    ...lineChartDefaults.plugins,
    tooltip: {
      ...lineChartDefaults.plugins?.tooltip,
      callbacks: {
        label(ctx) {
          const v = ctx.parsed.y;
          if (v == null) return "";
          return ` ${v.toLocaleString()} users`;
        },
      },
    },
  },
  scales: {
    ...lineChartDefaults.scales,
    y: {
      ...lineChartDefaults.scales?.y,
      ticks: {
        ...lineChartDefaults.scales?.y?.ticks,
        callback: (value) => Number(value).toLocaleString(),
      },
    },
  },
};

type Props = { data: DailyActiveUsersResponse };

export function DailyActiveUsersLineChart({ data }: Props) {
  const lineData: ChartData<"line"> = useMemo(
    () => ({
      labels: data.labels,
      datasets: [
        {
          label: "Daily active users",
          data: data.values,
          borderColor: "#818cf8",
          backgroundColor: "rgba(129, 140, 248, 0.12)",
          borderWidth: 2,
          fill: true,
          tension: 0.35,
          pointRadius: 0,
          pointHoverRadius: 5,
          pointHoverBackgroundColor: "#818cf8",
          pointHoverBorderColor: "#fff",
          pointHoverBorderWidth: 2,
        },
      ],
    }),
    [data]
  );

  return (
    <figure className="charts-panel__figure" aria-labelledby="chart-dau-heading">
      <div className="charts-panel__canvas">
        <Line data={lineData} options={lineOptions} />
      </div>
    </figure>
  );
}
