import { StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useApp } from "@/contexts/app-context";

export function HeaderToggle() {
  const { theme, toggleTheme, C } = useApp();
  return (
    <TouchableOpacity
      onPress={toggleTheme}
      style={[styles.btn, { borderColor: C.border }]}
    >
      <Ionicons
        name={theme === "dark" ? "sunny-outline" : "moon-outline"}
        size={16}
        color={C.text}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
});
