// Kiểu dữ liệu dùng chung cho các service

export interface Paginated<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ListParams {
  page?: number;
  limit?: number;
  search?: string;
  [key: string]: string | number | boolean | undefined;
}

// Hệ thống đơn tổ chức — dùng chung 1 organizationId
export const DEFAULT_ORG_ID = 1;
