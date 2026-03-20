import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { useCallback, useState } from "react";
import {
  Alert,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useFocusEffect, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useApp } from "@/contexts/app-context";
import { PhotoPicker } from "@/components/photo-picker";

const { width, height } = Dimensions.get("window");
const IMG_SIZE = width - 48;
const IMG_HEIGHT = height * 0.6;

export default function CaptureScreen() {
  const { C, addEntry, getAddress } = useApp();
  const [uri, setUri] = useState<string | null>(null);
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      return () => {
        setUri(null);
        setAddress("");
      };
    }, []),
  );

  const pick = async () => {
    const { status: cam } = await ImagePicker.requestCameraPermissionsAsync();
    if (cam !== "granted") {
      Alert.alert("Permission needed", "Camera access is required.");
      return;
    }
    const { status: loc } = await Location.requestForegroundPermissionsAsync();
    if (loc !== "granted") {
      Alert.alert("Permission needed", "Location access is required.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({ quality: 0.8 });
    if (result.canceled) return;

    setLoading(true);
    setUri(result.assets[0].uri);
    const coords = await Location.getCurrentPositionAsync({});
    setAddress(await getAddress(coords.coords));
    setLoading(false);
  };

  const clear = () => {
    setUri(null);
    setAddress("");
  };

  const save = async () => {
    await addEntry(uri!, address);
    router.push("/(tabs)/" as any);
  };

  if (!uri) {
    return (
      <View style={[styles.screen, { backgroundColor: C.bg }]}>
        <TouchableOpacity
          onPress={pick}
          activeOpacity={0.85}
          style={styles.emptyArea}
        >
          <View style={[styles.shutterRing, { borderColor: C.border }]}>
            <View style={[styles.shutterInner, { backgroundColor: C.surface }]}>
              <Ionicons name="camera" size={34} color={C.sub} />
            </View>
          </View>
          <Text style={[styles.emptyTitle, { color: C.text }]}>
            Take a Photo
          </Text>
          <Text style={[styles.emptyHint, { color: C.sub }]}>
            Location is saved automatically
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: C.bg }]}>
      <View style={styles.content}>
        <View style={[styles.dateBlock, { width: IMG_SIZE }]}>
          <Text style={[styles.dateWeekday, { color: C.text }]}>
            {new Date().toLocaleDateString("en-US", { weekday: "long" })}
          </Text>
          <Text style={[styles.dateSub, { color: C.sub }]}>
            {new Date().toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </Text>
        </View>
        <PhotoPicker
          uri={uri}
          address={address}
          loading={loading}
          onClear={clear}
          size={IMG_SIZE}
          imgHeight={IMG_HEIGHT}
        />
      </View>
      <View style={[styles.actions, { backgroundColor: C.bg }]}>
        <View style={[styles.btnRow, { width: IMG_SIZE }]}>
          <TouchableOpacity
            onPress={clear}
            style={[styles.discardBtn, { backgroundColor: C.surface }]}
          >
            <Ionicons name="trash-outline" size={16} color={C.danger} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={save}
            disabled={loading}
            style={[
              styles.saveBtn,
              {
                backgroundColor: loading ? C.surface : C.accent,
                opacity: loading ? 0.5 : 1,
              },
            ]}
          >
            <Text style={[styles.saveText, { color: C.accentText }]}>
              {loading ? "Locating..." : "Save to Diary"}
            </Text>
            <Ionicons name="arrow-forward" size={16} color={C.accentText} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  emptyArea: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 14,
    marginBottom: 70,
  },
  shutterRing: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  shutterInner: {
    width: 78,
    height: 78,
    borderRadius: 39,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTitle: { fontSize: 18, fontWeight: "600", letterSpacing: -0.3 },
  emptyHint: { fontSize: 13 },
  content: { flex: 1, alignItems: "center", justifyContent: "center", gap: 16 },
  dateBlock: { alignItems: "center", gap: 2 },
  dateWeekday: { fontSize: 28, fontWeight: "700", letterSpacing: -0.5 },
  dateSub: { fontSize: 14, fontWeight: "400" },
  actions: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 12,
    alignItems: "center",
  },
  btnRow: { flexDirection: "row", gap: 10 },
  discardBtn: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  saveBtn: {
    flex: 1,
    flexDirection: "row",
    borderRadius: 14,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  saveText: { fontSize: 15, fontWeight: "700" },
});
