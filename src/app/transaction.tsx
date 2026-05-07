import { useEffect, useMemo, useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { AppButton } from "@/components/AppButton";
import { CategoryPill } from "@/components/CategoryPill";
import { getCategoriesByType } from "@/data/categories";
import { CategoryKey, Transaction, TransactionType } from "@/types";
import { formatCurrency } from "@/utils/calculations";
import { getSettings, getTransactions, upsertTransaction } from "@/utils/storage";

export default function TransactionScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [currency, setCurrency] = useState("INR");
  const [type, setType] = useState<TransactionType>("expense");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<CategoryKey>("food");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(new Date().toISOString());

  useEffect(() => {
    Promise.all([getTransactions(), getSettings()]).then(([transactions, settings]) => {
      setCurrency(settings.currency);
      const existing = transactions.find((item) => item.id === id);
      if (!existing) return;

      setType(existing.type);
      setTitle(existing.title);
      setAmount(String(existing.amount));
      setCategory(existing.category);
      setNote(existing.note ?? "");
      setDate(existing.date);
    });
  }, [id]);

  const categories = useMemo(() => getCategoriesByType(type), [type]);
  const numericAmount = Number(amount.replace(/,/g, ""));
  const canSave = title.trim().length > 0 && Number.isFinite(numericAmount) && numericAmount > 0;

  const handleTypeChange = (nextType: TransactionType) => {
    setType(nextType);
    setCategory(nextType === "income" ? "salary" : "food");
  };

  const handleSave = async () => {
    if (!canSave) return;

    const transaction: Transaction = {
      id: id ?? `txn-${Date.now()}`,
      title: title.trim(),
      amount: numericAmount,
      type,
      category,
      date,
      note: note.trim() || undefined,
    };

    await upsertTransaction(transaction);
    router.back();
  };

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>{id ? "Edit transaction" : "Add transaction"}</Text>
          <Text style={styles.preview}>{formatCurrency(Number.isFinite(numericAmount) ? numericAmount : 0, currency)}</Text>

          <View style={styles.segment}>
            <AppButton label="Expense" variant={type === "expense" ? "primary" : "secondary"} onPress={() => handleTypeChange("expense")} />
            <AppButton label="Income" variant={type === "income" ? "primary" : "secondary"} onPress={() => handleTypeChange("income")} />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Title</Text>
            <TextInput value={title} onChangeText={setTitle} placeholder="e.g. Dinner, Salary" placeholderTextColor="#8B928B" style={styles.input} />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Amount</Text>
            <TextInput value={amount} onChangeText={setAmount} placeholder="0" placeholderTextColor="#8B928B" keyboardType="numeric" style={styles.input} />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Category</Text>
            <View style={styles.categoryWrap}>
              {categories.map((item) => (
                <CategoryPill key={item.key} category={item} selected={category === item.key} onPress={() => setCategory(item.key)} />
              ))}
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Note</Text>
            <TextInput value={note} onChangeText={setNote} placeholder="Optional note" placeholderTextColor="#8B928B" style={[styles.input, styles.note]} multiline />
          </View>

          <View style={styles.actions}>
            <AppButton label={id ? "Save changes" : "Add transaction"} onPress={handleSave} />
            <AppButton label="Cancel" variant="secondary" onPress={() => router.back()} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F7F7F2" },
  flex: { flex: 1 },
  content: { padding: 18, paddingBottom: 34, gap: 18 },
  title: { color: "#1C211D", fontSize: 30, fontWeight: "900" },
  preview: { color: "#1E6F5C", fontSize: 34, fontWeight: "900" },
  segment: { flexDirection: "row", gap: 10 },
  field: { gap: 8 },
  label: { color: "#3D463D", fontSize: 14, fontWeight: "900" },
  input: { minHeight: 52, borderRadius: 16, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#DDE3DD", paddingHorizontal: 16, color: "#1C211D", fontSize: 16, fontWeight: "800" },
  note: { minHeight: 92, paddingTop: 14, textAlignVertical: "top" },
  categoryWrap: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  actions: { gap: 10, marginTop: 8 },
});

