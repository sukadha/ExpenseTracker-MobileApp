import { useEffect } from "react";
import { router } from "expo-router";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import { preloadSampleData } from "@/utils/storage";

export default function SplashScreen() {
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    preloadSampleData().finally(() => {
      timeout = setTimeout(() => router.replace("/(tabs)"), 1400);
    });

    return () => clearTimeout(timeout);
  }, []);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.logo}>
        <Text style={styles.logoText}>₹</Text>
      </View>
      <Text style={styles.title}>SpendSmart</Text>
      <Text style={styles.subtitle}>Track Every Rupee</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F7F7F2",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  logo: {
    width: 104,
    height: 104,
    borderRadius: 30,
    backgroundColor: "#4ea893",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    color: "#FFFFFF",
    fontSize: 52,
    fontWeight: "900",
  },
  title: {
    color: "#1C211D",
    fontSize: 36,
    fontWeight: "900",
    marginTop: 24,
  },
  subtitle: {
    color: "#4e624e",
    fontSize: 18,
    fontWeight: "800",
    marginTop: 8,
  },
});
