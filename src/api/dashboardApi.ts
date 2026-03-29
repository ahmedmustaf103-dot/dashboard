import { apiGetJson } from "./client";
import type {
  AccountsResponse,
  BudgetCategoriesResponse,
  DailyActiveUsersResponse,
  DashboardPayload,
  RevenueByProductResponse,
  StatCardsResponse,
  TransactionsResponse,
} from "./types";

const V1 = "api/v1";

/** Fetch all dashboard resources in parallel. */
export async function fetchDashboardData(): Promise<DashboardPayload> {
  const [
    statCardsJson,
    dauJson,
    revenueJson,
    budgetJson,
    accountsJson,
    txJson,
  ] = await Promise.all([
    apiGetJson<StatCardsResponse>(`${V1}/stat-cards.json`),
    apiGetJson<DailyActiveUsersResponse>(`${V1}/daily-active-users.json`),
    apiGetJson<RevenueByProductResponse>(`${V1}/revenue-by-product.json`),
    apiGetJson<BudgetCategoriesResponse>(`${V1}/budget-categories.json`),
    apiGetJson<AccountsResponse>(`${V1}/accounts.json`),
    apiGetJson<TransactionsResponse>(`${V1}/transactions.json`),
  ]);

  return {
    statCards: statCardsJson.cards,
    dailyActiveUsers: dauJson,
    revenueByProduct: revenueJson,
    budgetCategories: budgetJson.categories,
    accounts: accountsJson.accounts,
    transactions: txJson.transactions,
  };
}
