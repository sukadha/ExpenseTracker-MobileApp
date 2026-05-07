import { useCallback, useMemo, useState } from "react";
import { useFocusEffect } from "expo-router";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { VictoryAxis, VictoryBar, VictoryChart, VictoryPie, VictoryTheme } from "victory-native";
import { AmountCard } from "@/components/AmountCard";
import { EmptyState } from "@/components/EmptyState";
import { getCategory } from "@/data/categories";
import { Transaction } from "@/types";
import { formatCurrency, getCategoryTotals, getDailyExpenseSeries, getMonthlyTransactions, getTotals } from "@/utils/calculations";
import { getSettings, getTransactions } from "@/utils/storage";

export default function AnalyticsScreen() {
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
  const categoryTotals = getCategoryTotals(monthly);
  const dailySeries = useMemo(() => getDailyExpenseSeries(transactions, 7), [transactions]);
  const pieData = categoryTotals.map((item) => {
    const category = getCategory(item.category);
    return { x: category.label, y: item.amount, color: category.color };
  });

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Analytics</Text>
        <View style={styles.cards}>
          <AmountCard label="Income" value={formatCurrency(totals.income, currency)} tone="income" />
          <AmountCard label="Expenses" value={formatCurrency(totals.expenses, currency)} tone="expense" />
        </View>

        {pieData.length === 0 ? (
          <EmptyState title="No expense data" message="Add expenses to unlock category and trend charts." />
        ) : (
          <>
            <View style={styles.chartCard}>
              <Text style={styles.chartTitle}>Category split</Text>
              <VictoryPie
                data={pieData}
                colorScale={pieData.map((item) => item.color)}
                height={270}
                innerRadius={62}
                padAngle={2}
                labels={({ datum }) => `${datum.x}`}
                style={{ labels: { fill: "#1C211D", fontSize: 11, fontWeight: "700" } }}
              />
            </View>

            <View style={styles.chartCard}>
              <Text style={styles.chartTitle}>Last 7 days</Text>
              <VictoryChart theme={VictoryTheme.material} height={260} domainPadding={18}>
                <VictoryAxis style={{ tickLabels: { fontSize: 10, fill: "#626A62" }, grid: { stroke: "transparent" } }} />
                <VictoryAxis dependentAxis style={{ tickLabels: { fontSize: 10, fill: "#626A62" }, grid: { stroke: "#E6EAE4" } }} />
                <VictoryBar data={dailySeries} style={{ data: { fill: "#1E6F5C", width: 18 } }} cornerRadius={{ top: 5 }} />
              </VictoryChart>
            </View>

            <View style={styles.list}>
              {categoryTotals.map((item) => {
                const category = getCategory(item.category);
                return (
                  <View key={item.category} style={styles.categoryRow}>
                    <Text style={styles.categoryName}>{category.emoji} {category.label}</Text>
                    <Text style={styles.categoryAmount}>{formatCurrency(item.amount, currency)}</Text>
                  </View>
                );
              })}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F7F7F2" },
  content: { padding: 18, paddingBottom: 32, gap: 16 },
  title: { color: "#1C211D", fontSize: 30, fontWeight: "900" },
  cards: { flexDirection: "row", gap: 12 },
  chartCard: { borderRadius: 18, borderWidth: 1, borderColor: "#DDE3DD", backgroundColor: "#FFFFFF", padding: 12, overflow: "hidden" },
  chartTitle: { color: "#1C211D", fontSize: 18, fontWeight: "900", margin: 4 },
  list: { gap: 10 },
  categoryRow: { minHeight: 54, borderRadius: 14, borderWidth: 1, borderColor: "#DDE3DD", backgroundColor: "#FFFFFF", paddingHorizontal: 14, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 },
  categoryName: { color: "#1C211D", fontSize: 15, fontWeight: "900" },
  categoryAmount: { color: "#626A62", fontSize: 14, fontWeight: "900" },
});

