import { apiFetch } from "@/lib/api";
import { ListParams, Paginated } from "./types";

export interface Product {
  id: number;
  code: string;
  sku?: string;
  name: string;
  categoryId: number;
  categoryName?: string;
  images?: string;
  description?: string;
  brand?: string;
  price?: number;
  weight?: number;
  size?: string;
  unit?: string;
  barcode?: string;
  status?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductListParams extends ListParams {
  categoryId?: number;
  status?: number;
}

export const productService = {
  list: (params: ProductListParams = {}) =>
    apiFetch<Paginated<Product>>("/product/list-all", { params }),
  detail: (id: number) => apiFetch<{ data: Product }>("/product/detail", { params: { id } }),
  create: (body: Partial<Product>) =>
    apiFetch("/product/create", { method: "POST", body }),
  update: (body: Partial<Product> & { id: number }) =>
    apiFetch("/product/update", { method: "PUT", body }),
  remove: (id: number) => apiFetch("/product/delete", { method: "DELETE", params: { id } }),
};
