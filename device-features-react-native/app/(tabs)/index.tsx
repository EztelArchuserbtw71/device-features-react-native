import { FlatList, StyleSheet, Text, View } from "react-native";
import { useApp } from "@/contexts/app-context";
import { DiaryCard } from "@/components/diary-card";
import { EmptyState } from "@/components/empty-state";

export default function DiaryScreen() {
  const { C, entries, removeEntry } = useApp();
  return (
    <View style={[styles.container, { backgroundColor: C.bg }]}>
      <FlatList
        data={entries}
        keyExtractor={(e) => e.id}
        renderItem={({ item }) => (
          <DiaryCard entry={item} onRemove={removeEntry} />
        )}
        indicatorStyle="default"
        contentContainerStyle={
          entries.length === 0 ? styles.empty : styles.list
        }
        ListHeaderComponent={
          entries.length > 0 ? (
            <Text style={[styles.count, { color: C.sub }]}>
              {entries.length} {entries.length === 1 ? "entry" : "entries"}
            </Text>
          ) : null
        }
        ListEmptyComponent={<EmptyState />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { paddingVertical: 8, paddingBottom: 24 },
  empty: { flex: 1 },
  count: {
    fontSize: 12,
    fontWeight: "500",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
    letterSpacing: 0.3,
  },
});
