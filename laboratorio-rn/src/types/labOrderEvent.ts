export type EventType = 'CREATED' | 'PROCESSING' | 'COMPLETED' | 'CANCELLED' | 'RESULT_UPDATED';
export type EventSource = 'WEB' | 'MOBILE' | 'SYSTEM';

export type LabOrderEvent = {
  id: string;
  lab_order_id: number;
  event_type: EventType;
  source: EventSource;
  note?: string;
  created_at: string;
};
