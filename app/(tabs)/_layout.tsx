import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useApp } from "@/contexts/app-context";
import { HeaderToggle } from "@/components/header-toggle";

export default function TabLayout() {
  const { C } = useApp();
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: C.accent,
        tabBarInactiveTintColor: C.sub,
        tabBarStyle: {
          backgroundColor: C.card,
          borderTopColor: C.border,
          borderTopWidth: 1,
        },
        headerStyle: { backgroundColor: C.bg },
        headerTintColor: C.text,
        headerShadowVisible: false,
        headerRight: () => <HeaderToggle />,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Travel Diary",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="book-outline" size={size} color={color} />
          ),
          tabBarLabel: "Diary",
        }}
      />
      <Tabs.Screen
        name="capture"
        options={{
          title: "New Entry",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="camera-outline" size={size} color={color} />
          ),
          tabBarLabel: "Capture",
        }}
      />
    </Tabs>
  );
}
