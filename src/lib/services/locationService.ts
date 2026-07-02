import { apiFetch } from "@/lib/api";
import { ListParams, Paginated } from "./types";

export const LOCATION_TYPES = [
  { value: "PLANTING_AREA", label: "Khu trồng trọt" },
  { value: "PRODUCTION_LINE", label: "Dây chuyền SX" },
  { value: "PROCESSING_AREA", label: "Khu chế biến" },
  { value: "PACKAGING_AREA", label: "Khu đóng gói" },
  { value: "QUALITY_CONTROL", label: "Kiểm định" },
  { value: "STORAGE_AREA", label: "Kho bãi" },
  { value: "OTHER", label: "Khác" },
] as const;

export interface Location {
  id: number;
  organizationId: number;
  name: string;
  shortCode: string;
  type: string;
  address?: string;
  gpsLatitude?: number;
  gpsLongitude?: number;
  region?: string;
  description?: string;
  status?: number;
  createdAt?: string;
}

export interface LocationListParams extends ListParams {
  type?: string;
  status?: number;
}

export const locationService = {
  list: (params: LocationListParams = {}) =>
    apiFetch<Paginated<Location>>("/location/list", { params }),
  detail: (id: number) => apiFetch<{ data: Location }>("/location/detail", { params: { id } }),
  create: (body: Partial<Location>) =>
    apiFetch("/location/create", { method: "POST", body }),
  update: (body: Partial<Location> & { id: number }) =>
    apiFetch("/location/update", { method: "PUT", body }),
  remove: (id: number) => apiFetch("/location/delete", { method: "DELETE", params: { id } }),
};
