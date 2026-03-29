import { useDashboardData } from "../context/DashboardDataContext";
import { StatCard } from "./StatCard";

export function StatCardsRow() {
  const { statCards } = useDashboardData();

  return (
    <section className="stats-row" aria-label="Key statistics">
      {statCards.map((card) => (
        <StatCard
          key={card.id}
          label={card.label}
          value={card.value}
          changeLabel={card.changeLabel}
          trend={card.trend}
          variant={card.variant}
        />
      ))}
    </section>
  );
}
