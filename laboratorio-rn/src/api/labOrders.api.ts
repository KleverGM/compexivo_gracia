import { http } from "./http";
import type { LabOrder } from "../types/labOrder";
import type { Paginated } from "../types/drf";

export async function listLabOrdersApi(): Promise<Paginated<LabOrder>> {
  const { data } = await http.get<Paginated<LabOrder>>("/api/lab-orders/");
  return data;
}

export async function createLabOrderApi(payload: { test: number; patient_name: string; source?: string }): Promise<LabOrder> {
  const { data } = await http.post<LabOrder>("/api/lab-orders/", payload);
  return data;
}

export async function updateLabOrderApi(id: number, payload: Partial<LabOrder> & { source?: string }): Promise<LabOrder> {
  const { data } = await http.patch<LabOrder>(`/api/lab-orders/${id}/`, payload);
  return data;
}

export async function deleteLabOrderApi(id: number): Promise<void> {
  await http.delete(`/api/lab-orders/${id}/`);
}
