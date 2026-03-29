import type { CSSProperties } from "react";
import { useDashboardData } from "../context/DashboardDataContext";

export function SkillsSection() {
  const { budgetCategories } = useDashboardData();

  return (
    <section className="panel skills" id="budgets" aria-labelledby="budgets-heading">
      <div className="panel__header">
        <h2 className="panel__title" id="budgets-heading">
          Budget pace
        </h2>
        <p className="panel__hint">% of monthly budget used so far</p>
      </div>
      <ul className="skills__list">
        {budgetCategories.map((c) => {
          const capped = Math.min(c.pctUsed, 100);
          const trackStyle = { "--skills-pct": `${capped}%` } as CSSProperties;
          return (
            <li key={c.name} className="skills__item">
              <div className="skills__row">
                <span className="skills__name">{c.name}</span>
                <span className="skills__pct mono">{c.pctUsed}%</span>
              </div>
              <div
                className="skills__track"
                style={trackStyle}
                role="progressbar"
                aria-valuenow={capped}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${c.name}: ${c.pctUsed} percent of budget used`}
              >
                <div
                  className={`skills__fill ${c.pctUsed > 90 ? "skills__fill--warn" : ""}`}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
