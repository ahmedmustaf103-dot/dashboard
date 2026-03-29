import { useDashboardData } from "../context/DashboardDataContext";

export function ActivityFeed() {
  const { transactions } = useDashboardData();

  return (
    <section className="panel activity" id="activity" aria-labelledby="activity-heading">
      <div className="panel__header">
        <h2 className="panel__title" id="activity-heading">
          Recent transactions
        </h2>
        <p className="panel__hint">Latest debits and credits (from API)</p>
      </div>
      <ul className="activity__list">
        {transactions.map((t) => (
          <li key={t.id} className="activity__item activity__item--txn">
            <div className="activity__txn-main">
              <p className="activity__title">{t.payee}</p>
              <p className="activity__meta">
                <span>{t.category}</span>
                <span aria-hidden> · </span>
                <span>{t.time}</span>
              </p>
            </div>
            <p
              className={`activity__amount mono ${t.positive ? "activity__amount--in" : "activity__amount--out"}`}
            >
              {t.amount}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
