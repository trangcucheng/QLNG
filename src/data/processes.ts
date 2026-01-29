export type Process = {
  id: string;
  name: string;
  category: string;
  status: "active" | "inactive" | "draft";
  steps: number;
  batches: number;
  avgBatchTypes: number;
};

export const processes: Process[] = [];

export const processStats = {
  total: 0,
  active: 0,
  activeBatches: 0,
  avgBatchTypes: 0,
  totalBatchTypes: 0
};
