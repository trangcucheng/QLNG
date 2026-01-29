export type Warranty = {
  id: string;
  warrantyCode: string;
  qrCode: string;
  customerName: string;
  customerPhone: string;
  productName: string;
  purchaseDate: string;
  warrantyPeriod: string;
  expiryDate: string;
  status: "active" | "expired" | "used";
};

export type WarrantyRequest = {
  id: string;
  requestCode: string;
  customerName: string;
  productName: string;
  issue: string;
  requestDate: string;
  status: "pending" | "inProgress" | "completed" | "rejected";
  technician?: string;
};

export const warranties: Warranty[] = [
  {
    id: "W001",
    warrantyCode: "BH-2025-001",
    qrCode: "QR123456",
    customerName: "Nguyễn Văn A",
    customerPhone: "0912345678",
    productName: "Sản phẩm Premium ABC",
    purchaseDate: "2025-01-15",
    warrantyPeriod: "12 tháng",
    expiryDate: "2026-01-15",
    status: "active"
  },
  {
    id: "W002",
    warrantyCode: "BH-2024-089",
    qrCode: "QR123457",
    customerName: "Trần Thị B",
    customerPhone: "0987654321",
    productName: "Sản phẩm Standard XYZ",
    purchaseDate: "2024-12-01",
    warrantyPeriod: "6 tháng",
    expiryDate: "2025-06-01",
    status: "active"
  },
  {
    id: "W003",
    warrantyCode: "BH-2024-050",
    qrCode: "QR123458",
    customerName: "Lê Văn C",
    customerPhone: "0901234567",
    productName: "Sản phẩm Deluxe DEF",
    purchaseDate: "2024-06-15",
    warrantyPeriod: "24 tháng",
    expiryDate: "2026-06-15",
    status: "used"
  }
];

export const warrantyRequests: WarrantyRequest[] = [
  {
    id: "WR001",
    requestCode: "YC-2025-001",
    customerName: "Nguyễn Văn A",
    productName: "Sản phẩm Premium ABC",
    issue: "Sản phẩm không hoạt động",
    requestDate: "2025-01-28",
    status: "pending"
  },
  {
    id: "WR002",
    requestCode: "YC-2025-002",
    customerName: "Trần Thị B",
    productName: "Sản phẩm Standard XYZ",
    issue: "Bị lỗi màn hình",
    requestDate: "2025-01-27",
    status: "inProgress",
    technician: "Kỹ thuật viên A"
  }
];

export const warrantyStats = {
  total: 0,
  active: 0,
  expired: 0,
  used: 0
};
