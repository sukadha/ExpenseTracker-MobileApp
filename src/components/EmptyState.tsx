import { StyleSheet, Text, View } from "react-native";

type Props = {
  title: string;
  message: string;
};

export function EmptyState({ title, message }: Props) {
  return (
    <View style={styles.empty}>
      <Text style={styles.icon}>🧾</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  empty: {
    minHeight: 220,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#DDE3DD",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  icon: {
    fontSize: 34,
    marginBottom: 10,
  },
  title: {
    color: "#1C211D",
    fontSize: 20,
    fontWeight: "900",
  },
  message: {
    color: "#626A62",
    fontSize: 14,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 20,
    marginTop: 6,
  },
});

