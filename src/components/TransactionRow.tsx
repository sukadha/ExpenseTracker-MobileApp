import { Pressable, StyleSheet, Text, View } from "react-native";
import { Swipeable } from "react-native-gesture-handler";
import { getCategory } from "@/data/categories";
import { formatCurrency, formatDate } from "@/utils/calculations";
import { Transaction } from "@/types";

type Props = {
  transaction: Transaction;
  currency: string;
  onPress: () => void;
  onDelete: () => void;
};

export function TransactionRow({ transaction, currency, onPress, onDelete }: Props) {
  const category = getCategory(transaction.category);
  const isIncome = transaction.type === "income";

  const renderRightActions = () => (
    <Pressable accessibilityRole="button" style={styles.deleteAction} onPress={onDelete}>
      <Text style={styles.deleteText}>Delete</Text>
    </Pressable>
  );

  return (
    <Swipeable renderRightActions={renderRightActions} overshootRight={false}>
      <Pressable style={({ pressed }) => [styles.row, pressed && styles.pressed]} onPress={onPress}>
        <View style={[styles.emoji, { backgroundColor: `${category.color}22` }]}>
          <Text style={styles.emojiText}>{category.emoji}</Text>
        </View>
        <View style={styles.body}>
          <Text style={styles.title}>{transaction.title}</Text>
          <Text style={styles.meta}>{category.label} · {formatDate(transaction.date)}</Text>
        </View>
        <Text style={[styles.amount, isIncome ? styles.income : styles.expense]}>
          {isIncome ? "+" : "-"}{formatCurrency(transaction.amount, currency)}
        </Text>
      </Pressable>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 74,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#DDE3DD",
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  pressed: {
    backgroundColor: "#F3F5F1",
  },
  emoji: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
  },
  emojiText: {
    fontSize: 22,
  },
  body: {
    flex: 1,
    gap: 4,
  },
  title: {
    color: "#1C211D",
    fontSize: 15,
    fontWeight: "900",
  },
  meta: {
    color: "#626A62",
    fontSize: 12,
    fontWeight: "700",
  },
  amount: {
    maxWidth: 116,
    textAlign: "right",
    fontSize: 14,
    fontWeight: "900",
  },
  income: {
    color: "#1E6F5C",
  },
  expense: {
    color: "#E76F51",
  },
  deleteAction: {
    width: 94,
    marginLeft: 8,
    borderRadius: 16,
    backgroundColor: "#E76F51",
    alignItems: "center",
    justifyContent: "center",
  },
  deleteText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
});

