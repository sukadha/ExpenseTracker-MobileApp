import { StyleSheet, Text, View } from "react-native";

type Props = {
  label: string;
  value: string;
  tone?: "income" | "expense" | "balance";
};

export function AmountCard({ label, value, tone = "balance" }: Props) {
  return (
    <View style={[styles.card, styles[tone]]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 104,
    borderRadius: 16,
    padding: 14,
    justifyContent: "space-between",
    borderWidth: 1,
  },
  balance: {
    backgroundColor: "#F2F7F4",
    borderColor: "#CFE1D6",
  },
  income: {
    backgroundColor: "#EDF8F1",
    borderColor: "#C9E8D2",
  },
  expense: {
    backgroundColor: "#FFF3EF",
    borderColor: "#F5D5CA",
  },
  label: {
    color: "#5F675F",
    fontSize: 13,
    fontWeight: "800",
  },
  value: {
    color: "#1C211D",
    fontSize: 20,
    fontWeight: "900",
  },
});

