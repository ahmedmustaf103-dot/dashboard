import "../../chart/registerChartJs";
import { useDashboardData } from "../../context/DashboardDataContext";
import { DailyActiveUsersLineChart } from "./DailyActiveUsersLineChart";
import { RevenueByProductBarChart } from "./RevenueByProductBarChart";

export function DashboardChartsSection() {
  const { dailyActiveUsers, revenueByProduct } = useDashboardData();

  return (
    <section className="charts-section" aria-label="Analytics charts">
      <div className="charts-section__grid">
        <article className="panel charts-panel">
          <header className="panel__header">
            <div>
              <h2 className="panel__title" id="chart-dau-heading">
                Daily active users
              </h2>
              <p className="panel__hint">Last 30 days · from API</p>
            </div>
          </header>
          <DailyActiveUsersLineChart data={dailyActiveUsers} />
        </article>

        <article className="panel charts-panel">
          <header className="panel__header">
            <div>
              <h2 className="panel__title" id="chart-revenue-heading">
                Revenue by product
              </h2>
              <p className="panel__hint">Trailing period · from API</p>
            </div>
          </header>
          <RevenueByProductBarChart data={revenueByProduct} />
        </article>
      </div>
    </section>
  );
}
