import { DashboardDataProvider } from "../context/DashboardDataContext";
import type { DashboardHeroNavTarget } from "./DashboardHero";
import { ActivityFeed } from "./ActivityFeed";
import { DashboardChartsSection } from "./charts/DashboardChartsSection";
import { DashboardHero } from "./DashboardHero";
import { ProjectsGrid } from "./ProjectsGrid";
import { SkillsSection } from "./SkillsSection";
import { StatCardsRow } from "./StatCardsRow";

export type DashboardHomeProps = {
  onHeroNavigate: (target: DashboardHeroNavTarget) => void;
  heroActivePill: DashboardHeroNavTarget;
};

/** Loads dashboard JSON via `fetch` then renders KPIs, charts, accounts, budgets, activity. */
export function DashboardHome({ onHeroNavigate, heroActivePill }: DashboardHomeProps) {
  return (
    <DashboardDataProvider>
      <div className="dashboard">
        <div className="dashboard__overview" id="dashboard-overview">
          <DashboardHero onNavigate={onHeroNavigate} activePill={heroActivePill} />
          <StatCardsRow />
        </div>
        <DashboardChartsSection />
        <div className="dashboard__grid">
          <div className="dashboard__primary">
            <ProjectsGrid />
          </div>
          <aside className="dashboard__secondary" aria-label="Budgets and activity">
            <SkillsSection />
            <ActivityFeed />
          </aside>
        </div>
      </div>
    </DashboardDataProvider>
  );
}
