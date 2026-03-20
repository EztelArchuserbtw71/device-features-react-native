import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useApp } from "@/contexts/app-context";

const { width, height } = Dimensions.get("window");

type Props = {
  uri: string;
  address: string;
  loading: boolean;
  onClear: () => void;
  size: number;
  imgHeight?: number;
};

export function PhotoPicker({
  uri,
  address,
  loading,
  onClear,
  size,
  imgHeight,
}: Props) {
  const { C } = useApp();
  return (
    <View style={[styles.wrap, { width: size, height: imgHeight ?? size }]}>
      <Image source={{ uri }} style={styles.photo} />
      <TouchableOpacity onPress={onClear} style={styles.clearBtn}>
        <Ionicons name="close" size={14} color="#fff" />
      </TouchableOpacity>
      <View style={[styles.locRow, { backgroundColor: "rgba(0,0,0,0.45)" }]}>
        <Ionicons
          name="location-sharp"
          size={12}
          color={loading ? "rgba(255,255,255,0.5)" : "#FF9F6A"}
        />
        <Text style={styles.locText} numberOfLines={1}>
          {loading ? "Getting location..." : address || "Unknown location"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { borderRadius: 24, overflow: "hidden" },
  photo: { width: "100%", height: "100%" },
  clearBtn: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center",
    justifyContent: "center",
  },
  locRow: {
    position: "absolute",
    bottom: 12,
    left: 12,
    right: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  locText: { color: "#fff", fontSize: 12, fontWeight: "500", flex: 1 },
});
