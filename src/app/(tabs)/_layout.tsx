import { Tabs } from "expo-router";
import { Text } from "react-native";

const tabIcon = (icon: string, color: string) => <Text style={{ color, fontSize: 20 }}>{icon}</Text>;

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#1E6F5C",
        tabBarInactiveTintColor: "#7A817A",
        tabBarStyle: {
          height: 66,
          paddingTop: 8,
          paddingBottom: 8,
          borderTopColor: "#DDE3DD",
          backgroundColor: "#FFFFFF",
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "800",
        },
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: ({ color }) => tabIcon("🏠", color) }} />
      <Tabs.Screen name="analytics" options={{ title: "Charts", tabBarIcon: ({ color }) => tabIcon("📊", color) }} />
      <Tabs.Screen name="budget" options={{ title: "Budget", tabBarIcon: ({ color }) => tabIcon("🎯", color) }} />
      <Tabs.Screen name="history" options={{ title: "History", tabBarIcon: ({ color }) => tabIcon("🧾", color) }} />
      <Tabs.Screen name="settings" options={{ title: "Settings", tabBarIcon: ({ color }) => tabIcon("⚙️", color) }} />
    </Tabs>
  );
}

