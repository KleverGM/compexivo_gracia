import { View, Text, Pressable, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../../App";

type Nav = NativeStackNavigationProp<RootStackParamList, "Home">;

type GlobalAuthStore = { accessToken?: string; refreshToken?: string };

export default function HomeScreen() {
  const navigation = useNavigation<Nav>();

  const logout = (): void => {
    const store = global as unknown as GlobalAuthStore;
    store.accessToken = undefined;
    store.refreshToken = undefined;
    navigation.replace("Login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menú</Text>
      <Text style={styles.sub}>CRUD Mongo mínimo + selects</Text>

        <Pressable onPress={() => navigation.navigate("TestCatalog")} style={styles.btn}>
          <Text style={styles.btnText}>Test Catalog</Text>
        </Pressable>

        <Pressable onPress={() => navigation.navigate("LabOrderEvents")} style={styles.btn}>
          <Text style={styles.btnText}>Lab Order Events</Text>
        </Pressable>

       <Pressable onPress={logout} style={[styles.btn, styles.btnDanger]}>
        <Text style={[styles.btnText, styles.btnDangerText]}>Salir (logout)</Text>
       </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d1117", padding: 16 },
  title: { color: "#58a6ff", fontSize: 24, fontWeight: "800", marginBottom: 6, marginTop: 10 },
  sub: { color: "#8b949e", marginBottom: 20, fontSize: 14 },
  section: { marginBottom: 24 },
  sectionDesc: { 
    color: "#8b949e", 
    fontSize: 13, 
    marginBottom: 16,
    lineHeight: 18,
  },
  btn: {
    backgroundColor: "#21262d",
    borderColor: "#58a6ff",
    borderWidth: 1,
    padding: 14,
    borderRadius: 8,
    marginBottom: 12,
  },
  btnText: { color: "#58a6ff", fontWeight: "700", fontSize: 16 },
  btnDesc: { color: "#8b949e", fontSize: 13, marginTop: 6, lineHeight: 18 },
  btnDanger: { borderColor: "#ff7b72", marginTop: 20 },
  btnDangerText: { color: "#ff7b72" },
});