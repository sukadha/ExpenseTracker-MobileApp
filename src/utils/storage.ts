import AsyncStorage from "@react-native-async-storage/async-storage";
import { sampleBudgets, sampleTransactions } from "@/data/sampleData";
import { AppSettings, Budget, Transaction } from "@/types";

const TRANSACTIONS_KEY = "spendsmart:transactions";
const BUDGETS_KEY = "spendsmart:budgets";
const SETTINGS_KEY = "spendsmart:settings";
const PRELOADED_KEY = "spendsmart:sample-preloaded";

export const defaultSettings: AppSettings = {
  currency: "INR",
  sampleDataEnabled: true,
};

const readJson = async <T,>(key: string, fallback: T): Promise<T> => {
  const value = await AsyncStorage.getItem(key);
  if (!value) return fallback;

  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
};

const writeJson = async (key: string, value: unknown) => {
  await AsyncStorage.setItem(key, JSON.stringify(value));
};

export const preloadSampleData = async () => {
  const alreadyPreloaded = await AsyncStorage.getItem(PRELOADED_KEY);
  if (alreadyPreloaded) return;

  await AsyncStorage.multiSet([
    [TRANSACTIONS_KEY, JSON.stringify(sampleTransactions)],
    [BUDGETS_KEY, JSON.stringify(sampleBudgets)],
    [SETTINGS_KEY, JSON.stringify(defaultSettings)],
    [PRELOADED_KEY, "true"],
  ]);
};

export const getTransactions = async () => readJson<Transaction[]>(TRANSACTIONS_KEY, []);

export const saveTransactions = async (transactions: Transaction[]) => {
  await writeJson(TRANSACTIONS_KEY, transactions);
};

export const upsertTransaction = async (transaction: Transaction) => {
  const transactions = await getTransactions();
  const exists = transactions.some((item) => item.id === transaction.id);
  const next = exists
    ? transactions.map((item) => (item.id === transaction.id ? transaction : item))
    : [transaction, ...transactions];

  await saveTransactions(next);
  return next;
};

export const deleteTransaction = async (id: string) => {
  const transactions = await getTransactions();
  const next = transactions.filter((item) => item.id !== id);
  await saveTransactions(next);
  return next;
};

export const getBudgets = async () => readJson<Budget[]>(BUDGETS_KEY, sampleBudgets);

export const saveBudgets = async (budgets: Budget[]) => {
  await writeJson(BUDGETS_KEY, budgets);
};

export const getSettings = async () => readJson<AppSettings>(SETTINGS_KEY, defaultSettings);

export const saveSettings = async (settings: AppSettings) => {
  await writeJson(SETTINGS_KEY, settings);
};

export const resetAllData = async () => {
  await AsyncStorage.multiRemove([TRANSACTIONS_KEY, BUDGETS_KEY, SETTINGS_KEY, PRELOADED_KEY]);
  await preloadSampleData();
};

