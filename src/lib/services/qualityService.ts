import { apiFetch } from "@/lib/api";
import { ListParams, Paginated } from "./types";

export interface QualityStandard {
  id: number;
  organizationId: number;
  name: string;
  code: string;
  description?: string;
  productId?: number;
  locationId?: number;
  batchType?: string;
  createdAt?: string;
}

export interface QualityCheck {
  id: number;
  batchId: number;
  standardId: number;
  checkDate: string;
  inspector?: string;
  notes?: string;
  testStatus?: string;
  approvalStatus?: string;
  approvalNote?: string;
  approvedAt?: string;
  createdAt?: string;
}

export const qualityService = {
  // Tiêu chuẩn chất lượng
  listStandards: (params: ListParams = {}) =>
    apiFetch<Paginated<QualityStandard>>("/quality-standard/list", { params }),
  createStandard: (body: Partial<QualityStandard>) =>
    apiFetch("/quality-standard/create", { method: "POST", body }),
  updateStandard: (body: Partial<QualityStandard> & { id: number }) =>
    apiFetch("/quality-standard/update", { method: "PUT", body }),
  removeStandard: (id: number) =>
    apiFetch("/quality-standard/delete", { method: "DELETE", params: { id } }),

  // Phiếu kiểm định
  listChecks: (params: ListParams & { batchId?: number; standardId?: number } = {}) =>
    apiFetch<Paginated<QualityCheck>>("/quality-check/list", { params }),
  checkDetail: (id: number) =>
    apiFetch<{ data: QualityCheck }>("/quality-check/detail", { params: { id } }),
  createCheck: (body: {
    batchId: number;
    standardId: number;
    checkDate: string;
    inspector?: string;
    notes?: string;
  }) => apiFetch("/quality-check/create", { method: "POST", body }),
  approveCheck: (body: {
    checkId: number;
    approvalStatus: string;
    approvedBy: number;
    approvalNote?: string;
  }) => apiFetch("/quality-check/approve", { method: "POST", body }),
};
