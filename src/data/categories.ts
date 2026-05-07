import { Category, CategoryKey, TransactionType } from "@/types";

export const categories: Category[] = [
  { key: "food", label: "Food", emoji: "🍛", color: "#E76F51", type: "expense" },
  { key: "transport", label: "Transport", emoji: "🚌", color: "#2A9D8F", type: "expense" },
  { key: "shopping", label: "Shopping", emoji: "🛍️", color: "#9B5DE5", type: "expense" },
  { key: "bills", label: "Bills", emoji: "💡", color: "#F4A261", type: "expense" },
  { key: "health", label: "Health", emoji: "💊", color: "#43AA8B", type: "expense" },
  { key: "entertainment", label: "Fun", emoji: "🎬", color: "#577590", type: "expense" },
  { key: "education", label: "Learning", emoji: "📚", color: "#277DA1", type: "expense" },
  { key: "salary", label: "Salary", emoji: "💼", color: "#3A7D44", type: "income" },
  { key: "freelance", label: "Freelance", emoji: "💻", color: "#118AB2", type: "income" },
  { key: "other", label: "Other", emoji: "✨", color: "#6C757D", type: "both" },
];

export const getCategory = (key: CategoryKey) => categories.find((category) => category.key === key) ?? categories[categories.length - 1];

export const getCategoriesByType = (type: TransactionType) =>
  categories.filter((category) => category.type === type || category.type === "both");

