import { http } from "./http";
import type { TestCatalog } from "../types/testCatalog";

export async function listTestCatalogApi(): Promise<TestCatalog[]> {
  const { data } = await http.get<TestCatalog[]>("/api/test-catalog/");
  return data;
}

export async function createTestCatalogApi(payload: Omit<TestCatalog, "id">): Promise<TestCatalog> {
  const { data } = await http.post<TestCatalog>("/api/test-catalog/", payload);
  return data;
}

export async function updateTestCatalogApi(id: string, payload: Partial<TestCatalog>): Promise<TestCatalog> {
  const { data } = await http.patch<TestCatalog>(`/api/test-catalog/${id}/`, payload);
  return data;
}

export async function deleteTestCatalogApi(id: string): Promise<void> {
  await http.delete(`/api/test-catalog/${id}/`);
}
