import { Budget, Transaction } from "@/types";

const daysAgo = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString();
};

export const sampleTransactions: Transaction[] = [
  { id: "sample-1", title: "Monthly salary", amount: 52000, type: "income", category: "salary", date: daysAgo(6), note: "Main income" },
  { id: "sample-2", title: "Freelance website", amount: 8500, type: "income", category: "freelance", date: daysAgo(3), note: "Landing page work" },
  { id: "sample-3", title: "Groceries", amount: 1850, type: "expense", category: "food", date: daysAgo(0), note: "Weekly essentials" },
  { id: "sample-4", title: "Metro card recharge", amount: 600, type: "expense", category: "transport", date: daysAgo(1) },
  { id: "sample-5", title: "Electricity bill", amount: 1420, type: "expense", category: "bills", date: daysAgo(2) },
  { id: "sample-6", title: "Movie night", amount: 950, type: "expense", category: "entertainment", date: daysAgo(3) },
  { id: "sample-7", title: "Online course", amount: 1299, type: "expense", category: "education", date: daysAgo(4) },
  { id: "sample-8", title: "Medicines", amount: 480, type: "expense", category: "health", date: daysAgo(5) },
  { id: "sample-9", title: "T-shirt", amount: 899, type: "expense", category: "shopping", date: daysAgo(6) },
  { id: "sample-10", title: "Lunch", amount: 260, type: "expense", category: "food", date: daysAgo(1) },
  { id: "sample-11", title: "Auto ride", amount: 180, type: "expense", category: "transport", date: daysAgo(0) },
  { id: "sample-12", title: "Mobile recharge", amount: 349, type: "expense", category: "bills", date: daysAgo(7) },
];

export const sampleBudgets: Budget[] = [
  { category: "food", limit: 8000 },
  { category: "transport", limit: 3500 },
  { category: "shopping", limit: 5000 },
  { category: "bills", limit: 6000 },
  { category: "entertainment", limit: 3000 },
  { category: "health", limit: 2500 },
  { category: "education", limit: 4000 },
];

