import { apiFetch } from "@/lib/api";
import { ListParams, Paginated } from "./types";

export interface QrBatch {
  id: number;
  organizationId: number;
  name?: string;
  description?: string;
  totalQuantity: number;
  generatedQuantity: number;
  serialStart: number;
  hasSecretCode: boolean;
  enableScanAlert: boolean;
  scanAlertThreshold?: number;
  status: string;
  processProgress: number;
  createdAt?: string;
}

export interface QrCode {
  id: number;
  qrBatchId: number;
  code: string;
  secretCode?: string;
  serialNumber: number;
  assignedBatchId?: number;
  productSerialInBatch?: number;
  qrStatus: string;
  scanCount: number;
  lastScannedAt?: string;
  createdAt?: string;
}

export interface QrScanAlert {
  id: number;
  qrCodeId: number;
  scanCount: number;
  threshold: number;
  alertedAt: string;
  isResolved: boolean;
  resolvedAt?: string;
  note?: string;
}

export const qrService = {
  // Lô QR
  listBatches: (params: ListParams = {}) =>
    apiFetch<Paginated<QrBatch>>("/qr-batch/list", { params }),
  createBatch: (body: Partial<QrBatch>) =>
    apiFetch("/qr-batch/create", { method: "POST", body }),
  batchDetail: (id: number) => apiFetch<{ data: QrBatch }>("/qr-batch/detail", { params: { id } }),

  // Mã QR
  listCodes: (params: ListParams & { qrBatchId?: number; assignedBatchId?: number; qrStatus?: string } = {}) =>
    apiFetch<Paginated<QrCode>>("/qr-code/list", { params }),
  assignToBatch: (body: { batchId: number; qrCodeIds: number[] }) =>
    apiFetch("/qr-code/assign-to-batch", { method: "POST", body }),
  recall: (body: { qrCodeIds: number[] }) =>
    apiFetch("/qr-code/recall", { method: "POST", body }),
  updateStatus: (body: { qrCodeId: number; status: string }) =>
    apiFetch("/qr-code/update-status", { method: "PUT", body }),

  // Cảnh báo chống giả
  listAlerts: (params: ListParams & { isResolved?: boolean } = {}) =>
    apiFetch<Paginated<QrScanAlert>>("/qr-scan-alert/list", { params }),
  resolveAlert: (body: { id: number; note?: string }) =>
    apiFetch("/qr-scan-alert/resolve", { method: "POST", body }),
};
