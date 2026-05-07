import { useCallback, useState } from "react";
import { router, useFocusEffect } from "expo-router";
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { AmountCard } from "@/components/AmountCard";
import { EmptyState } from "@/components/EmptyState";
import { TransactionRow } from "@/components/TransactionRow";
import { Transaction } from "@/types";
import { formatCurrency, getMonthlyTransactions, getTotals } from "@/utils/calculations";
import { deleteTransaction, getSettings, getTransactions } from "@/utils/storage";

export default function DashboardScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [currency, setCurrency] = useState("INR");

  const load = useCallback(() => {
    Promise.all([getTransactions(), getSettings()]).then(([storedTransactions, settings]) => {
      setTransactions(storedTransactions);
      setCurrency(settings.currency);
    });
  }, []);

  useFocusEffect(load);

  const monthly = getMonthlyTransactions(transactions);
  const totals = getTotals(monthly);
  const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

  const handleDelete = async (id: string) => {
    setTransactions(await deleteTransaction(id));
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.kicker}>SpendSmart</Text>
            <Text style={styles.title}>Track Every Rupee</Text>
          </View>
          <Pressable accessibilityRole="button" style={styles.addButton} onPress={() => router.push("/transaction")}>
            <Text style={styles.addText}>＋</Text>
          </Pressable>
        </View>

        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>This month balance</Text>
          <Text style={styles.balance}>{formatCurrency(totals.balance, currency)}</Text>
        </View>

        <View style={styles.cards}>
          <AmountCard label="Income" value={formatCurrency(totals.income, currency)} tone="income" />
          <AmountCard label="Expenses" value={formatCurrency(totals.expenses, currency)} tone="expense" />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent activity</Text>
          <Pressable onPress={() => router.push("/(tabs)/history")}>
            <Text style={styles.link}>View all</Text>
          </Pressable>
        </View>

        {recent.length === 0 ? (
          <EmptyState title="No transactions" message="Add your first income or expense to see your dashboard." />
        ) : (
          <View style={styles.list}>
            {recent.map((item) => (
              <TransactionRow
                key={item.id}
                transaction={item}
                currency={currency}
                onPress={() => router.push({ pathname: "/transaction", params: { id: item.id } })}
                onDelete={() => handleDelete(item.id)}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F7F7F2" },
  content: { padding: 18, paddingBottom: 28, gap: 16 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 12 },
  kicker: { color: "#1E6F5C", fontSize: 14, fontWeight: "900" },
  title: { color: "#1C211D", fontSize: 28, fontWeight: "900", marginTop: 4 },
  addButton: { width: 52, height: 52, borderRadius: 18, backgroundColor: "#1E6F5C", alignItems: "center", justifyContent: "center" },
  addText: { color: "#FFFFFF", fontSize: 30, fontWeight: "700", marginTop: -2 },
  balanceCard: { minHeight: 132, borderRadius: 20, backgroundColor: "#1C211D", padding: 20, justifyContent: "space-between" },
  balanceLabel: { color: "#CAD5CA", fontSize: 14, fontWeight: "800" },
  balance: { color: "#FFFFFF", fontSize: 34, fontWeight: "900" },
  cards: { flexDirection: "row", gap: 12 },
  sectionHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  sectionTitle: { color: "#1C211D", fontSize: 20, fontWeight: "900" },
  link: { color: "#1E6F5C", fontSize: 14, fontWeight: "900" },
  list: { gap: 10 },
});

