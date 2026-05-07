import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import { Alert, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AppSettings } from "@/types";
import { defaultSettings, getSettings, resetAllData, saveSettings } from "@/utils/storage";

const currencies = ["INR", "USD", "EUR", "GBP"];

export default function SettingsScreen() {
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);

  const load = useCallback(() => {
    getSettings().then(setSettings);
  }, []);

  useFocusEffect(load);

  const updateCurrency = async (currency: string) => {
    const next = { ...settings, currency };
    setSettings(next);
    await saveSettings(next);
  };

  const handleReset = () => {
    Alert.alert("Reset SpendSmart?", "This restores sample data and clears your custom transactions.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Reset",
        style: "destructive",
        onPress: async () => {
          await resetAllData();
          load();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Settings</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Currency</Text>
          <Text style={styles.cardText}>Choose how amounts are formatted throughout the app.</Text>
          <View style={styles.currencyGrid}>
            {currencies.map((currency) => {
              const selected = settings.currency === currency;
              return (
                <Pressable
                  key={currency}
                  onPress={() => updateCurrency(currency)}
                  style={({ pressed }) => [styles.currencyButton, selected && styles.currencySelected, pressed && styles.pressed]}
                >
                  <Text style={[styles.currencyText, selected && styles.currencyTextSelected]}>{currency}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Local storage</Text>
          <Text style={styles.cardText}>Your transactions, budgets, and preferences stay on this device with AsyncStorage.</Text>
          <AppButton label="Reset sample data" variant="danger" onPress={handleReset} />
        </View>

        <View style={styles.about}>
          <Text style={styles.aboutTitle}>SpendSmart</Text>
          <Text style={styles.aboutText}>Beginner-friendly expense tracking with budgets, charts, swipe actions, and rupee-first formatting.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F7F7F2" },
  content: { padding: 18, paddingBottom: 32, gap: 16 },
  title: { color: "#1C211D", fontSize: 30, fontWeight: "900" },
  card: { borderRadius: 18, borderWidth: 1, borderColor: "#DDE3DD", backgroundColor: "#FFFFFF", padding: 16, gap: 12 },
  cardTitle: { color: "#1C211D", fontSize: 18, fontWeight: "900" },
  cardText: { color: "#626A62", fontSize: 14, fontWeight: "700", lineHeight: 20 },
  currencyGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  currencyButton: { minWidth: 72, minHeight: 44, borderRadius: 14, borderWidth: 1, borderColor: "#DDE3DD", backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center" },
  currencySelected: { backgroundColor: "#1E6F5C", borderColor: "#1E6F5C" },
  currencyText: { color: "#1C211D", fontWeight: "900" },
  currencyTextSelected: { color: "#FFFFFF" },
  pressed: { opacity: 0.75 },
  about: { padding: 6 },
  aboutTitle: { color: "#1E6F5C", fontSize: 18, fontWeight: "900" },
  aboutText: { color: "#626A62", fontSize: 14, fontWeight: "700", lineHeight: 20, marginTop: 4 },
});

