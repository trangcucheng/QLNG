export type Certificate = {
  id: string;
  name: string;
  certificateNumber: string;
  unit: string;
  productionArea: string;
  issueDate: string;
  expiryDate: string;
  status: "active" | "expiring" | "expired";
  daysRemaining?: number;
};

export const certificates: Certificate[] = [
  {
    id: "CN001",
    name: "Chứng nhận ATTP",
    certificateNumber: "12345/ATTP-BYT",
    unit: "Bộ Y Tế",
    productionArea: "Nhà máy Hà Nội",
    issueDate: "2024-01-15",
    expiryDate: "2026-01-15",
    status: "active",
    daysRemaining: 351
  },
  {
    id: "CN002",
    name: "Giấy phép ĐKKD",
    certificateNumber: "0108123456",
    unit: "Sở Kế Hoạch & Đầu Tư",
    productionArea: "Công ty MTA-HT",
    issueDate: "2023-06-01",
    expiryDate: "2026-06-01",
    status: "active",
    daysRemaining: 488
  },
  {
    id: "CN003",
    name: "Chứng nhận ISO 9001",
    certificateNumber: "ISO-9001-2024",
    unit: "Tổ chức quốc tế ISO",
    productionArea: "Toàn bộ hệ thống",
    issueDate: "2024-03-20",
    expiryDate: "2026-03-20",
    status: "active",
    daysRemaining: 415
  },
  {
    id: "CN004",
    name: "Chứng nhận HACCP",
    certificateNumber: "HACCP-2024-VN",
    unit: "Cục ATTP",
    productionArea: "Nhà máy Đà Nẵng",
    issueDate: "2025-01-10",
    expiryDate: "2026-02-10",
    status: "expiring",
    daysRemaining: 12
  },
  {
    id: "CN005",
    name: "Giấy phép môi trường",
    certificateNumber: "MT-2023-001",
    unit: "Sở Tài Nguyên & Môi Trường",
    productionArea: "Nhà máy TP.HCM",
    issueDate: "2023-12-01",
    expiryDate: "2026-01-20",
    status: "expired",
    daysRemaining: -9
  }
];

export const certificateStats = {
  total: 0,
  active: 0,
  expiring: 0,
  expired: 0
};
