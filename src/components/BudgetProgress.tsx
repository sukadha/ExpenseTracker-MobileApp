import { StyleSheet, Text, View } from "react-native";
import { getCategory } from "@/data/categories";
import { formatCurrency } from "@/utils/calculations";
import { Budget } from "@/types";

type Props = Budget & {
  spent: number;
  percent: number;
  overBudget: boolean;
  currency: string;
};

export function BudgetProgress({ category, limit, spent, percent, overBudget, currency }: Props) {
  const info = getCategory(category);
  const width = `${Math.min(100, percent)}%` as `${number}%`;

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.name}>{info.emoji} {info.label}</Text>
        <Text style={[styles.percent, overBudget && styles.over]}>{percent}%</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width, backgroundColor: overBudget ? "#E76F51" : info.color }]} />
      </View>
      <Text style={styles.caption}>{formatCurrency(spent, currency)} spent of {formatCurrency(limit, currency)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#DDE3DD",
    backgroundColor: "#FFFFFF",
    padding: 14,
    gap: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  name: {
    color: "#1C211D",
    fontSize: 15,
    fontWeight: "900",
  },
  percent: {
    color: "#1E6F5C",
    fontWeight: "900",
  },
  over: {
    color: "#E76F51",
  },
  track: {
    height: 10,
    borderRadius: 10,
    backgroundColor: "#EEF2EE",
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 10,
  },
  caption: {
    color: "#626A62",
    fontSize: 13,
    fontWeight: "700",
  },
});
