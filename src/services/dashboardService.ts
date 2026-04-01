import { FinanceRecord } from "../types";

export function buildDashboardSummary(records: FinanceRecord[]) {
  const totalIncome = records
    .filter((record) => record.type === "income")
    .reduce((sum, record) => sum + record.amount, 0);

  const totalExpenses = records
    .filter((record) => record.type === "expense")
    .reduce((sum, record) => sum + record.amount, 0);

  const netBalance = totalIncome - totalExpenses;

  const categoryTotals = records.reduce<Record<string, number>>((acc, record) => {
    acc[record.category] = (acc[record.category] ?? 0) + record.amount;
    return acc;
  }, {});

  const recentActivity = [...records]
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
    .slice(0, 5);

  return {
    totalIncome,
    totalExpenses,
    netBalance,
    categoryTotals,
    recentActivity,
  };
}

export function buildMonthlyTrend(records: FinanceRecord[]) {
  const trendMap = records.reduce<Record<string, { income: number; expense: number }>>((acc, record) => {
    const monthKey = record.date.slice(0, 7);
    if (!acc[monthKey]) {
      acc[monthKey] = { income: 0, expense: 0 };
    }

    if (record.type === "income") {
      acc[monthKey].income += record.amount;
    } else {
      acc[monthKey].expense += record.amount;
    }

    return acc;
  }, {});

  return Object.entries(trendMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, values]) => ({
      month,
      income: values.income,
      expense: values.expense,
      net: values.income - values.expense,
    }));
}
