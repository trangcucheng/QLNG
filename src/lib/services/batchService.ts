import { apiFetch } from "@/lib/api";
import { ListParams, Paginated } from "./types";

export const BATCH_TYPES = [
  { value: "PRODUCTION", label: "Sản xuất" },
  { value: "HARVEST", label: "Thu hoạch" },
  { value: "PROCESSING", label: "Chế biến" },
  { value: "PACKAGING", label: "Đóng gói" },
  { value: "DISTRIBUTION", label: "Phân phối" },
  { value: "RAW_MATERIAL", label: "Nguyên liệu" },
] as const;

export const BATCH_STATUSES = [
  { value: "ACTIVE", label: "Đang hoạt động" },
  { value: "IN_PROGRESS", label: "Đang xử lý" },
  { value: "COMPLETED", label: "Hoàn thành" },
  { value: "RECALLED", label: "Thu hồi" },
] as const;

export interface Batch {
  id: number;
  organizationId?: number;
  batchCode: string;
  batchType: string;
  productId: number;
  productName?: string;
  productCode?: string;
  locationId?: number;
  locationName?: string;
  locationRegion?: string;
  quantity?: number;
  unit?: string;
  sourceBatchIds?: number[];
  productionDate?: string;
  expiryDate?: string;
  batchStatus?: string;
  status?: number;
  blockchainStatus?: string;
  blockchainTxHash?: string;
  blockchainNetwork?: string;
  blockchainAnchoredAt?: string;
  createdAt?: string;
}

export interface BatchListParams extends ListParams {
  batchType?: string;
  productId?: number;
  locationId?: number;
  status?: number;
}

export interface TraceabilityResult {
  batch: Batch;
  sourceChain: TraceNode[];
  derivedChain: TraceNode[];
}
export interface TraceNode {
  batch: Batch;
  sources?: TraceNode[];
  derived?: TraceNode[];
}

export const batchService = {
  list: (params: BatchListParams = {}) =>
    apiFetch<Paginated<Batch>>("/batch/list", { params }),
  detail: (id: number) => apiFetch<{ data: Batch }>("/batch/detail", { params: { id } }),
  create: (body: Partial<Batch>) => apiFetch("/batch/create", { method: "POST", body }),
  update: (body: Partial<Batch> & { id: number }) =>
    apiFetch("/batch/update", { method: "PUT", body }),
  remove: (id: number) => apiFetch("/batch/delete", { method: "DELETE", params: { id } }),
  traceability: (id: number) =>
    apiFetch<{ data: TraceabilityResult }>(`/batch/traceability/${id}`),
  updateStatus: (body: { id: number; batchStatus: string; note?: string }) =>
    apiFetch("/batch/update-status", { method: "PUT", body }),
  qrStatistics: (batchId: number) => apiFetch(`/batch/qr-statistics/${batchId}`),
  // Chuyển đổi vòng đời
  harvest: (body: Record<string, unknown>) => apiFetch("/batch/harvest", { method: "POST", body }),
  process: (body: Record<string, unknown>) => apiFetch("/batch/process", { method: "POST", body }),
  package: (body: Record<string, unknown>) => apiFetch("/batch/package", { method: "POST", body }),
  distribute: (body: Record<string, unknown>) => apiFetch("/batch/distribute", { method: "POST", body }),
};
