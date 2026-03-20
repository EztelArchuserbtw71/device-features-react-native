import { AppProvider, useApp } from "@/contexts/app-context";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

export const unstable_settings = {
  initialRouteName: "(tabs)",
};

function Layout() {
  const { theme } = useApp();
  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />
      <StatusBar style={theme === "dark" ? "light" : "dark"} />
    </>
  );
}

export default function RootLayout() {
  return (
    <AppProvider>
      <Layout />
    </AppProvider>
  );
}
