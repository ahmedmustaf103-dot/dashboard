export type DashboardHeroNavTarget = "overview" | "this-month" | "accounts";

type DashboardHeroProps = {
  onNavigate: (target: DashboardHeroNavTarget) => void;
  activePill: DashboardHeroNavTarget;
};

/** Headline strip above the KPI row. */
export function DashboardHero({ onNavigate, activePill }: DashboardHeroProps) {
  return (
    <header className="dashboard-hero">
      <div className="dashboard-hero__pills" aria-label="Dashboard scope">
        <button
          type="button"
          className={`dashboard-hero__pill${activePill === "overview" ? " dashboard-hero__pill--current" : ""}`}
          onClick={() => onNavigate("overview")}
        >
          Overview
        </button>
        <button
          type="button"
          className={`dashboard-hero__pill dashboard-hero__pill--accent${
            activePill === "this-month" ? " dashboard-hero__pill--current" : ""
          }`}
          onClick={() => onNavigate("this-month")}
        >
          This month
        </button>
        <button
          type="button"
          className={`dashboard-hero__pill${activePill === "accounts" ? " dashboard-hero__pill--current" : ""}`}
          onClick={() => onNavigate("accounts")}
        >
          All accounts
        </button>
      </div>
      <h2 className="dashboard-hero__title">Your metrics at a glance</h2>
      <p className="dashboard-hero__lead">
        Spending, trends, and account activity in one calm view.
      </p>
      <div className="dashboard-hero__glow" aria-hidden />
    </header>
  );
}
