import { useEffect, useState } from "react";
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from "react-native";

import { listTestCatalogApi, createTestCatalogApi, deleteTestCatalogApi } from "../api/testCatalog.api";
import type { TestCatalog } from "../types/testCatalog";

function normalizeText(input: string): string {
  return input.trim();
}

export default function TestCatalogScreen() {
  const [items, setItems] = useState<TestCatalog[]>([]);
  const [testName, setTestName] = useState("");
  const [category, setCategory] = useState("");
  const [normalRange, setNormalRange] = useState("");
  const [method, setMethod] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const load = async (): Promise<void> => {
    try {
      setErrorMessage("");
      const data = await listTestCatalogApi();
      setItems(data);
    } catch {
      setErrorMessage("No se pudo cargar test catalog. ¿Login? ¿Token?");
    }
  };

  useEffect(() => { load(); }, []);

  const createItem = async (): Promise<void> => {
    try {
      setErrorMessage("");

      const cleanTestName = normalizeText(testName);
      if (!cleanTestName) return setErrorMessage("Test name es requerido");

      const created = await createTestCatalogApi({
        test_name: cleanTestName,
        category: normalizeText(category) || undefined,
        normal_range: normalizeText(normalRange) || undefined,
        method: normalizeText(method) || undefined,
        is_active: true,
      });

      setItems((prev) => [created, ...prev]);
      setTestName("");
      setCategory("");
      setNormalRange("");
      setMethod("");
    } catch {
      setErrorMessage("No se pudo crear test catalog.");
    }
  };

  const removeItem = async (id: string): Promise<void> => {
    try {
      setErrorMessage("");
      await deleteTestCatalogApi(id);
      setItems((prev) => prev.filter((it) => it.id !== id));
    } catch {
      setErrorMessage("No se pudo eliminar test catalog.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Test Catalog</Text>
      <Text style={styles.error}>{errorMessage || "Catálogo"}</Text>

      <Text style={styles.label}>Test Name</Text>
      <TextInput
        value={testName}
        onChangeText={setTestName}
        placeholder="Hemoglobina"
        placeholderTextColor="#8b949e"
        style={styles.input}
      />

      <Text style={styles.label}>Category (opcional)</Text>
      <TextInput
        value={category}
        onChangeText={setCategory}
        placeholder="Hematología"
        placeholderTextColor="#8b949e"
        style={styles.input}
      />

      <Text style={styles.label}>Normal Range (opcional)</Text>
      <TextInput
        value={normalRange}
        onChangeText={setNormalRange}
        placeholder="12-16 g/dL"
        placeholderTextColor="#8b949e"
        style={styles.input}
      />

      <Text style={styles.label}>Method (opcional)</Text>
      <TextInput
        value={method}
        onChangeText={setMethod}
        placeholder="Espectrofotometría"
        placeholderTextColor="#8b949e"
        style={styles.input}
      />

      <Pressable onPress={createItem} style={styles.btn}>
        <Text style={styles.btnText}>Crear</Text>
      </Pressable>

      <Pressable onPress={load} style={[styles.btn, { marginBottom: 12 }]}>
        <Text style={styles.btnText}>Refrescar</Text>
      </Pressable>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 10 }}>
              <Text style={styles.rowText} numberOfLines={1}>{item.test_name}</Text>
              {!!item.category && (
                <Text style={styles.rowSub} numberOfLines={1}>
                  Categoría: {item.category}
                </Text>
              )}
              {!!item.normal_range && (
                <Text style={styles.rowSub} numberOfLines={1}>
                  Rango normal: {item.normal_range}
                </Text>
              )}
              {!!item.method && (
                <Text style={styles.rowSub} numberOfLines={1}>
                  Método: {item.method}
                </Text>
              )}
            </View>
            <Pressable onPress={() => removeItem(item.id)} style={styles.delBtn}>
              <Text style={styles.delBtnText}>X</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d1117", padding: 16 },
  title: { color: "#58a6ff", fontSize: 24, fontWeight: "800", marginBottom: 6, marginTop: 10 },
  error: { color: "#ff7b72", marginBottom: 8, fontSize: 14 },
  label: { color: "#8b949e", fontSize: 14, marginBottom: 4, marginTop: 8 },
  input: {
    backgroundColor: "#161b22",
    borderWidth: 1,
    borderColor: "#30363d",
    borderRadius: 8,
    color: "#c9d1d9",
    paddingVertical: 10,
    paddingHorizontal: 14,
    fontSize: 14,
  },
  btn: {
    backgroundColor: "#21262d",
    borderColor: "#58a6ff",
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 12,
  },
  btnText: { color: "#58a6ff", fontWeight: "700", fontSize: 16 },
  row: {
    backgroundColor: "#161b22",
    borderWidth: 1,
    borderColor: "#30363d",
    borderRadius: 8,
    padding: 14,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  rowText: { fontSize: 16, color: "#c9d1d9", fontWeight: "700" },
  rowSub: { fontSize: 13, color: "#8b949e", marginTop: 4, lineHeight: 18 },
  delBtn: {
    backgroundColor: "#ff7b72",
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  delBtnText: { color: "#0d1117", fontWeight: "700", fontSize: 16 },
});
