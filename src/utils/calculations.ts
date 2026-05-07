import { Budget, CategoryKey, Transaction } from "@/types";

export const getMonthKey = (date = new Date()) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

export const getTransactionMonthKey = (transaction: Transaction) => getMonthKey(new Date(transaction.date));

export const formatCurrency = (amount: number, currency = "INR") =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);

export const formatDate = (isoDate: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(isoDate));

export const sumByType = (transactions: Transaction[], type: Transaction["type"]) =>
  transactions.filter((item) => item.type === type).reduce((total, item) => total + item.amount, 0);

export const getMonthlyTransactions = (transactions: Transaction[], monthKey = getMonthKey()) =>
  transactions.filter((item) => getTransactionMonthKey(item) === monthKey);

export const getTotals = (transactions: Transaction[]) => {
  const income = sumByType(transactions, "income");
  const expenses = sumByType(transactions, "expense");
  return {
    income,
    expenses,
    balance: income - expenses,
  };
};

export const getCategoryTotals = (transactions: Transaction[]) => {
  const totals = new Map<CategoryKey, number>();

  transactions
    .filter((item) => item.type === "expense")
    .forEach((item) => totals.set(item.category, (totals.get(item.category) ?? 0) + item.amount));

  return Array.from(totals.entries())
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);
};

export const getBudgetUsage = (transactions: Transaction[], budgets: Budget[], monthKey = getMonthKey()) =>
  budgets.map((budget) => {
    const spent = transactions
      .filter((item) => item.type === "expense" && item.category === budget.category && getTransactionMonthKey(item) === monthKey)
      .reduce((total, item) => total + item.amount, 0);

    return {
      ...budget,
      spent,
      remaining: Math.max(0, budget.limit - spent),
      percent: budget.limit > 0 ? Math.min(100, Math.round((spent / budget.limit) * 100)) : 0,
      overBudget: spent > budget.limit,
    };
  });

export const getDailyExpenseSeries = (transactions: Transaction[], days = 7) => {
  const now = new Date();
  const result = Array.from({ length: days }, (_, offset) => {
    const date = new Date(now);
    date.setDate(now.getDate() - (days - offset - 1));
    const key = date.toISOString().slice(0, 10);
    return { x: `${date.getDate()}/${date.getMonth() + 1}`, y: 0, key };
  });

  transactions
    .filter((item) => item.type === "expense")
    .forEach((item) => {
      const key = item.date.slice(0, 10);
      const match = result.find((point) => point.key === key);
      if (match) match.y += item.amount;
    });

  return result.map(({ x, y }) => ({ x, y }));
};

