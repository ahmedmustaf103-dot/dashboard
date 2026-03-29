import type { StatCardTrend, StatCardVariant } from "../api/types";

type StatCardProps = {
  label: string;
  value: string;
  changeLabel: string;
  trend: StatCardTrend;
  variant: StatCardVariant;
};

const trendArrow: Record<StatCardTrend, string> = {
  up: "↑",
  down: "↓",
  neutral: "→",
};

export function StatCard({ label, value, changeLabel, trend, variant }: StatCardProps) {
  return (
    <article className={`stat-card stat-card--${variant}`}>
      <div className="stat-card__top">
        <p className="stat-card__label">{label}</p>
        <span className="stat-card__icon" aria-hidden>
          <StatGlyph variant={variant} />
        </span>
      </div>
      <p className="stat-card__value">{value}</p>
      <p
        className={`stat-card__change stat-card__change--${trend}`}
        aria-label={`${changeLabel}. Trend ${trend}.`}
      >
        <span className="stat-card__arrow" aria-hidden>
          {trendArrow[trend]}
        </span>
        {changeLabel}
      </p>
    </article>
  );
}

function StatGlyph({ variant }: { variant: StatCardVariant }) {
  switch (variant) {
    case "violet":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "cyan":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      );
    case "emerald":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <line x1="12" y1="1" x2="12" y2="23" />
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      );
    case "amber":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <line x1="19" y1="8" x2="19" y2="14" />
          <line x1="22" y1="11" x2="16" y2="11" />
        </svg>
      );
  }
}
