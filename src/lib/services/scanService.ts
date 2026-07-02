import { apiFetch } from "@/lib/api";
import { ListParams, Paginated } from "./types";

export interface ScanLog {
  id: number;
  batchId?: number;
  productId?: number;
  scannedAt: string;
  ipAddress?: string;
  deviceInfo?: string;
  location?: string;
  batchCode?: string;
  batchType?: string;
  productName?: string;
  productCode?: string;
}

export const scanService = {
  list: (params: ListParams & { batchId?: number; productId?: number; fromDate?: string; toDate?: string } = {}) =>
    apiFetch<Paginated<ScanLog>>("/qr-scan-log/list", { params }),
  statsByProduct: (productId: number) =>
    apiFetch<{ productId: number; totalScans: number }>("/qr-scan-log/stats/product", { params: { productId } }),
  statsByBatch: (batchId: number) =>
    apiFetch<{ batchId: number; totalScans: number }>("/qr-scan-log/stats/batch", { params: { batchId } }),
};

// Tra cứu công khai cho người tiêu dùng (không cần đăng nhập)
export interface VerifyQrResult {
  authentic: boolean;
  status: string;
  message: string;
  scanCount?: number;
  firstScannedAt?: string;
  data: {
    qrCode?: { code: string; serialNumber: number; productSerialInBatch?: number; qrStatus: string };
    batch?: Record<string, unknown> | null;
    product?: Record<string, unknown> | null;
    location?: Record<string, unknown> | null;
    sourceChain?: unknown[];
    certifications?: unknown[];
    qualityChecks?: unknown[];
  } | null;
}

export const publicVerifyService = {
  verifyQr: (code: string, secretCode?: string) =>
    apiFetch<VerifyQrResult>("/qr-code/verify", { params: { code, secretCode }, auth: false }),
};
