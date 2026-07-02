import { apiFetch } from "@/lib/api";
import { ListParams, Paginated } from "./types";

export interface Category {
  id: number;
  name: string;
  description?: string;
  status?: number;
  createdAt?: string;
}

export const categoryService = {
  list: (params: ListParams = {}) =>
    apiFetch<Paginated<Category>>("/category/list-all", { params }),
  detail: (id: number) => apiFetch<{ data: Category }>("/category/detail", { params: { id } }),
  create: (body: Partial<Category>) =>
    apiFetch("/category/create", { method: "POST", body }),
  update: (body: Partial<Category> & { id: number }) =>
    apiFetch("/category/update", { method: "PUT", body }),
  remove: (id: number) => apiFetch("/category/delete", { method: "DELETE", params: { id } }),
};
