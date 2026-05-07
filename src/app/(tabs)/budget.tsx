import { useCallback, useMemo, useState } from "react";
import { useFocusEffect } from "expo-router";
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { BudgetProgress } from "@/components/BudgetProgress";
import { getCategory } from "@/data/categories";
import { Budget } from "@/types";
import { getBudgetUsage } from "@/utils/calculations";
import { getBudgets, getSettings, getTransactions, saveBudgets } from "@/utils/storage";

export default function BudgetScreen() {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [spentData, setSpentData] = useState<ReturnType<typeof getBudgetUsage>>([]);
  const [currency, setCurrency] = useState("INR");

  const load = useCallback(() => {
    Promise.all([getTransactions(), getBudgets(), getSettings()]).then(([transactions, storedBudgets, settings]) => {
      setBudgets(storedBudgets);
      setSpentData(getBudgetUsage(transactions, storedBudgets));
      setCurrency(settings.currency);
    });
  }, []);

  useFocusEffect(load);

  const totalProgress = useMemo(() => {
    const limit = spentData.reduce((sum, item) => sum + item.limit, 0);
    const spent = spentData.reduce((sum, item) => sum + item.spent, 0);
    return limit > 0 ? Math.round((spent / limit) * 100) : 0;
  }, [spentData]);

  const updateBudget = async (category: Budget["category"], value: string) => {
    const limit = Math.max(0, Number(value.replace(/,/g, "")) || 0);
    const next = budgets.map((item) => (item.category === category ? { ...item, limit } : item));
    setBudgets(next);
    await saveBudgets(next);
    load();
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Budget</Text>
        <View style={styles.hero}>
          <Text style={styles.heroLabel}>Monthly budget used</Text>
          <Text style={styles.heroValue}>{totalProgress}%</Text>
          <Text style={styles.heroHint}>Edit limits below. SpendSmart tracks this month automatically.</Text>
        </View>

        <View style={styles.list}>
          {spentData.map((item) => {
            const category = getCategory(item.category);
            return (
              <View key={item.category} style={styles.budgetEdit}>
                <BudgetProgress {...item} currency={currency} />
                <View style={styles.limitRow}>
                  <Text style={styles.limitLabel}>{category.emoji} {category.label} limit</Text>
                  <TextInput
                    defaultValue={String(item.limit)}
                    keyboardType="numeric"
                    onEndEditing={(event) => updateBudget(item.category, event.nativeEvent.text)}
                    style={styles.limitInput}
                  />
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F7F7F2" },
  content: { padding: 18, paddingBottom: 32, gap: 16 },
  title: { color: "#1C211D", fontSize: 30, fontWeight: "900" },
  hero: { borderRadius: 20, backgroundColor: "#1E6F5C", padding: 20, gap: 8 },
  heroLabel: { color: "#D7E8DD", fontSize: 14, fontWeight: "900" },
  heroValue: { color: "#FFFFFF", fontSize: 42, fontWeight: "900" },
  heroHint: { color: "#EAF5ED", fontSize: 14, fontWeight: "700", lineHeight: 20 },
  list: { gap: 14 },
  budgetEdit: { gap: 8 },
  limitRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, paddingHorizontal: 4 },
  limitLabel: { flex: 1, color: "#626A62", fontSize: 13, fontWeight: "800" },
  limitInput: { width: 104, minHeight: 42, borderRadius: 12, borderWidth: 1, borderColor: "#DDE3DD", backgroundColor: "#FFFFFF", paddingHorizontal: 12, color: "#1C211D", fontWeight: "900", textAlign: "right" },
});

