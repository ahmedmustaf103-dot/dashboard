import { useDashboardData } from "../context/DashboardDataContext";

export function ProjectsGrid() {
  const { accounts } = useDashboardData();

  return (
    <section className="panel projects" id="accounts" aria-labelledby="accounts-heading">
      <div className="panel__header">
        <h2 className="panel__title" id="accounts-heading">
          Accounts
        </h2>
        <p className="panel__hint">Balances as of today (from API)</p>
      </div>
      <ul className="projects__grid">
        {accounts.map((a) => (
          <li key={a.title}>
            <article className="project-card">
              <h3 className="project-card__title">{a.title}</h3>
              <p className="project-card__balance mono" aria-label={`Balance ${a.balance}`}>
                {a.balance}
              </p>
              <p className="project-card__desc">{a.description}</p>
              <ul className="project-card__tags">
                {a.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <a className="project-card__link" href={a.href}>
                View activity
                <span aria-hidden> →</span>
              </a>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
