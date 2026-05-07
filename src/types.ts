export type TransactionType = "income" | "expense";

export type CategoryKey =
  | "food"
  | "transport"
  | "shopping"
  | "bills"
  | "health"
  | "entertainment"
  | "education"
  | "salary"
  | "freelance"
  | "other";

export type Category = {
  key: CategoryKey;
  label: string;
  emoji: string;
  color: string;
  type: TransactionType | "both";
};

export type Transaction = {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: CategoryKey;
  date: string;
  note?: string;
};

export type Budget = {
  category: CategoryKey;
  limit: number;
};

export type AppSettings = {
  currency: string;
  sampleDataEnabled: boolean;
};

