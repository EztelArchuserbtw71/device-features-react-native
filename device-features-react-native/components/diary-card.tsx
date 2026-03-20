import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useApp, DiaryEntry } from "@/contexts/app-context";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width - 32;

type Props = { entry: DiaryEntry; onRemove: (id: string) => void };

export function DiaryCard({ entry, onRemove }: Props) {
  const { C } = useApp();
  const date = new Date(entry.timestamp);

  return (
    <View
      style={[styles.card, { backgroundColor: C.card, borderColor: C.border }]}
    >
      <View style={[styles.header, { borderBottomColor: C.border }]}>
        <View style={styles.headerLeft}>
          <View style={[styles.avatar, { backgroundColor: C.surface }]}>
            <Ionicons name="location-sharp" size={14} color={C.accent} />
          </View>
          <View style={styles.headerText}>
            <Text
              style={[styles.locationTitle, { color: C.text }]}
              numberOfLines={1}
            >
              {entry.address?.split(",")[0] || "Unknown location"}
            </Text>
            <Text
              style={[styles.locationSub, { color: C.sub }]}
              numberOfLines={1}
            >
              {entry.address?.split(",").slice(1, 3).join(",").trim() || ""}
            </Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => onRemove(entry.id)}
          style={styles.removeBtn}
        >
          <Ionicons name="close" size={18} color={C.sub} />
        </TouchableOpacity>
      </View>

      <Image source={{ uri: entry.uri }} style={styles.image} />

      <View style={[styles.footer, { borderTopColor: C.border }]}>
        <Ionicons name="time-outline" size={12} color={C.sub} />
        <Text style={[styles.date, { color: C.sub }]}>
          {date.toLocaleDateString("en-US", {
            weekday: "short",
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    alignSelf: "center",
    borderRadius: 20,
    borderWidth: 1,
    overflow: "hidden",
    marginVertical: 8,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1 },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  headerText: { flex: 1 },
  locationTitle: { fontSize: 13, fontWeight: "700" },
  locationSub: { fontSize: 11, fontWeight: "400" },
  removeBtn: { padding: 4 },
  image: { width: "100%", aspectRatio: 1 },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopWidth: 1,
  },
  date: { fontSize: 12, fontWeight: "500" },
});
