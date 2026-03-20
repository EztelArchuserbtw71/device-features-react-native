import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import * as Location from "expo-location";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type DiaryEntry = {
  id: string;
  uri: string;
  address: string;
  timestamp: number;
};

type Theme = "light" | "dark";

export const Colors = {
  light: {
    bg: "#FAF7F2",
    card: "#FFFFFF",
    text: "#1A1209",
    sub: "#9C8E7A",
    accent: "#C2692A",
    accentText: "#FFFFFF",
    border: "#EDE8DF",
    danger: "#DC2626",
    surface: "#F0EBE3",
    overlay: "rgba(20,12,4,0.45)",
    tint: "#6B5744",
  },
  dark: {
    bg: "#100E0B",
    card: "#1C1915",
    text: "#F5F0E8",
    sub: "#7A7060",
    accent: "#E07A3A",
    accentText: "#FFFFFF",
    border: "#2A2520",
    danger: "#F87171",
    surface: "#252019",
    overlay: "rgba(0,0,0,0.65)",
    tint: "#B8A898",
  },
};

type AppCtx = {
  theme: Theme;
  C: typeof Colors.light;
  toggleTheme: () => void;
  entries: DiaryEntry[];
  addEntry: (uri: string, address: string) => Promise<void>;
  removeEntry: (id: string) => Promise<void>;
  getAddress: (coords: {
    latitude: number;
    longitude: number;
  }) => Promise<string>;
};

const Ctx = createContext<AppCtx>(null!);
const STORAGE_KEY = "diary_entries";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [entries, setEntries] = useState<DiaryEntry[]>([]);

  const C = Colors[theme];

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((raw) => {
      if (raw) setEntries(JSON.parse(raw));
    });
    Notifications.requestPermissionsAsync();
  }, []);

  const persist = async (data: DiaryEntry[]) => {
    setEntries(data);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  const addEntry = async (uri: string, address: string) => {
    const entry: DiaryEntry = {
      id: Date.now().toString(),
      uri,
      address,
      timestamp: Date.now(),
    };
    await persist([entry, ...entries]);
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "New Travel Entry!",
        body: address || "New travel entry added.",
        sound: true,
      },
      trigger: null,
    });
  };

  const removeEntry = async (id: string) => {
    await persist(entries.filter((e) => e.id !== id));
  };

  const getAddress = useCallback(
    async (coords: { latitude: number; longitude: number }) => {
      try {
        const [geo] = await Location.reverseGeocodeAsync(coords);
        return [geo.name, geo.street, geo.city, geo.region, geo.country]
          .filter(Boolean)
          .join(", ");
      } catch {
        return "Unknown location";
      }
    },
    [],
  );

  return (
    <Ctx.Provider
      value={{
        theme,
        C,
        toggleTheme,
        entries,
        addEntry,
        removeEntry,
        getAddress,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export const useApp = () => useContext(Ctx);
