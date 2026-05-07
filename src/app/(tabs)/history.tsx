import { useCallback, useMemo, useState } from "react";
import { router, useFocusEffect } from "expo-router";
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { EmptyState } from "@/components/EmptyState";
import { TransactionRow } from "@/components/TransactionRow";
import { Transaction } from "@/types";
import { deleteTransaction, getSettings, getTransactions } from "@/utils/storage";

export default function HistoryScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [currency, setCurrency] = useState("INR");
  const [query, setQuery] = useState("");

  const load = useCallback(() => {
    Promise.all([getTransactions(), getSettings()]).then(([storedTransactions, settings]) => {
      setTransactions(storedTransactions);
      setCurrency(settings.currency);
    });
  }, []);

  useFocusEffect(load);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return [...transactions]
      .filter((item) => !needle || item.title.toLowerCase().includes(needle) || item.note?.toLowerCase().includes(needle))
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [query, transactions]);

  const handleDelete = async (id: string) => {
    setTransactions(await deleteTransaction(id));
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>History</Text>
          <Pressable style={styles.addButton} onPress={() => router.push("/transaction")}>
            <Text style={styles.addText}>Add</Text>
          </Pressable>
        </View>

        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search transactions"
          placeholderTextColor="#8B928B"
          style={styles.search}
        />

        {filtered.length === 0 ? (
          <EmptyState title="Nothing here" message="Try a different search or add a new transaction." />
        ) : (
          <View style={styles.list}>
            {filtered.map((item) => (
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
  content: { padding: 18, paddingBottom: 28, gap: 14 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  title: { color: "#1C211D", fontSize: 30, fontWeight: "900" },
  addButton: { minHeight: 42, borderRadius: 14, backgroundColor: "#1E6F5C", paddingHorizontal: 18, alignItems: "center", justifyContent: "center" },
  addText: { color: "#FFFFFF", fontWeight: "900" },
  search: { minHeight: 50, borderRadius: 16, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#DDE3DD", paddingHorizontal: 16, color: "#1C211D", fontSize: 15, fontWeight: "700" },
  list: { gap: 10 },
});

