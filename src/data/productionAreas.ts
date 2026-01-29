export type ProductionArea = {
  id: string;
  code: string;
  name: string;
  location: string;
  members: number;
  batches: number;
  status: "active" | "inactive";
};

export const productionAreas: ProductionArea[] = [];

export const productionAreaStats = {
  total: 0,
  active: 0,
  members: 0,
  batches: 0
};
