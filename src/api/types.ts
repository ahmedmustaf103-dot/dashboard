export type StatCardTrend = "up" | "down" | "neutral";
export type StatCardVariant = "violet" | "cyan" | "emerald" | "amber";

export type StatCardData = {
  id: string;
  label: string;
  value: string;
  changeLabel: string;
  trend: StatCardTrend;
  variant: StatCardVariant;
};

export type StatCardsResponse = { cards: StatCardData[] };

export type DailyActiveUsersResponse = {
  labels: string[];
  values: number[];
};

export type RevenueByProductResponse = {
  products: { name: string; revenue: number }[];
};

export type BudgetCategory = { name: string; pctUsed: number };
export type BudgetCategoriesResponse = { categories: BudgetCategory[] };

export type Account = {
  title: string;
  balance: string;
  description: string;
  tags: string[];
  href: string;
};
export type AccountsResponse = { accounts: Account[] };

export type Transaction = {
  id: string;
  payee: string;
  category: string;
  amount: string;
  positive: boolean;
  time: string;
};
export type TransactionsResponse = { transactions: Transaction[] };

/** Normalized bundle used by dashboard UI */
export type DashboardPayload = {
  statCards: StatCardData[];
  dailyActiveUsers: DailyActiveUsersResponse;
  revenueByProduct: RevenueByProductResponse;
  budgetCategories: BudgetCategory[];
  accounts: Account[];
  transactions: Transaction[];
};
