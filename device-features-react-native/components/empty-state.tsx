import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useApp } from "@/contexts/app-context";

export function EmptyState() {
  const { C } = useApp();
  return (
    <View style={styles.wrap}>
      <View style={[styles.iconWrap, { borderColor: C.border }]}>
        <Ionicons name="camera-outline" size={32} color={C.sub} />
      </View>
      <Text style={[styles.title, { color: C.text }]}>No entries yet</Text>
      <Text style={[styles.sub, { color: C.sub }]}>
        Your travel memories will appear here
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    paddingBottom: 60,
  },
  iconWrap: {
    width: 72,
    height: 72,
    borderRadius: 20,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 18, fontWeight: "600", letterSpacing: -0.3 },
  sub: { fontSize: 13, textAlign: "center", maxWidth: 220 },
});
