import { http } from "./http";
import type { LabOrderEvent } from "../types/labOrderEvent";

export async function listLabOrderEventsApi(lab_order_id?: number): Promise<LabOrderEvent[]> {
  const params = lab_order_id ? { lab_order_id } : {};
  const { data } = await http.get<LabOrderEvent[]>("/api/lab-order-events/", { params });
  return data;
}

export async function createLabOrderEventApi(payload: Omit<LabOrderEvent, "id" | "created_at">): Promise<LabOrderEvent> {
  const { data } = await http.post<LabOrderEvent>("/api/lab-order-events/", payload);
  return data;
}

export async function deleteLabOrderEventApi(id: string): Promise<void> {
  await http.delete(`/api/lab-order-events/${id}/`);
}
