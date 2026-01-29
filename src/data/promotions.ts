export type Campaign = {
  id: string;
  name: string;
  type: string;
  startDate: string;
  endDate: string;
  status: "active" | "scheduled" | "completed" | "draft";
};

export type Reward = {
  id: string;
  name: string;
  type: string;
  value: string;
  quantity: number;
  claimed: number;
  status: "active" | "inactive";
};

export const campaigns: Campaign[] = [
  {
    id: "CP001",
    name: "Khuyến mãi Tết 2026",
    type: "Giảm giá",
    startDate: "2026-01-20",
    endDate: "2026-02-15",
    status: "active"
  },
  {
    id: "CP002",
    name: "Quà tặng tri ân",
    type: "Tặng quà",
    startDate: "2026-03-01",
    endDate: "2026-03-31",
    status: "scheduled"
  }
];

export const rewards: Reward[] = [
  {
    id: "R001",
    name: "Voucher giảm 100k",
    type: "Voucher",
    value: "100,000 VNĐ",
    quantity: 1000,
    claimed: 350,
    status: "active"
  },
  {
    id: "R002",
    name: "Tặng sản phẩm",
    type: "Sản phẩm",
    value: "1 sản phẩm",
    quantity: 500,
    claimed: 125,
    status: "active"
  }
];

export const promotionStats = {
  totalCampaigns: 0,
  activeCampaigns: 0,
  scheduledCampaigns: 0,
  completedCampaigns: 0,
  draftCampaigns: 0
};
