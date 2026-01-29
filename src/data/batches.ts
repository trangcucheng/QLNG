export type Batch = {
  id: string;
  batchNumber: string;
  productName: string;
  productSKU: string;
  quantity: number;
  unit: string;
  manufactureDate: string;
  expiryDate: string;
  status: 'pending' | 'processing' | 'completed' | 'shipped';
  location: string;
  qrGenerated: boolean;
};

export const batchesData: Batch[] = [
  {
    id: 'BATCH001',
    batchNumber: 'LOT-2026-001',
    productName: 'Gạo ST25 Cao Cấp',
    productSKU: 'MTA-GT-001',
    quantity: 1000,
    unit: 'kg',
    manufactureDate: '2026-01-15',
    expiryDate: '2026-07-15',
    status: 'completed',
    location: 'Kho A - Tầng 1',
    qrGenerated: true,
  },
  {
    id: 'BATCH002',
    batchNumber: 'LOT-2026-002',
    productName: 'Cà phê Robusta nguyên chất',
    productSKU: 'MTA-CF-001',
    quantity: 500,
    unit: 'kg',
    manufactureDate: '2026-01-18',
    expiryDate: '2027-01-18',
    status: 'processing',
    location: 'Kho B - Tầng 2',
    qrGenerated: true,
  },
  {
    id: 'BATCH003',
    batchNumber: 'LOT-2026-003',
    productName: 'Trà xanh Thái Nguyên',
    productSKU: 'MTA-TR-001',
    quantity: 300,
    unit: 'kg',
    manufactureDate: '2026-01-20',
    expiryDate: '2026-12-20',
    status: 'pending',
    location: 'Kho A - Tầng 2',
    qrGenerated: false,
  },
  {
    id: 'BATCH004',
    batchNumber: 'LOT-2026-004',
    productName: 'Gạo Jasmine Thơm',
    productSKU: 'MTA-GT-002',
    quantity: 1500,
    unit: 'kg',
    manufactureDate: '2026-01-10',
    expiryDate: '2026-06-10',
    status: 'shipped',
    location: 'Kho A - Tầng 1',
    qrGenerated: true,
  },
  {
    id: 'BATCH005',
    batchNumber: 'LOT-2026-005',
    productName: 'Cam sành Việt Nam',
    productSKU: 'MTA-FR-001',
    quantity: 800,
    unit: 'kg',
    manufactureDate: '2026-01-22',
    expiryDate: '2026-02-22',
    status: 'processing',
    location: 'Kho C - Tầng 1',
    qrGenerated: true,
  },
  {
    id: 'BATCH006',
    batchNumber: 'LOT-2026-006',
    productName: 'Cà phê Arabica hảo hạng',
    productSKU: 'MTA-CF-002',
    quantity: 400,
    unit: 'kg',
    manufactureDate: '2026-01-12',
    expiryDate: '2027-01-12',
    status: 'completed',
    location: 'Kho B - Tầng 1',
    qrGenerated: true,
  },
  {
    id: 'BATCH007',
    batchNumber: 'LOT-2026-007',
    productName: 'Xoài cát Hòa Lộc',
    productSKU: 'MTA-FR-002',
    quantity: 600,
    unit: 'kg',
    manufactureDate: '2026-01-25',
    expiryDate: '2026-02-15',
    status: 'pending',
    location: 'Kho C - Tầng 2',
    qrGenerated: false,
  },
  {
    id: 'BATCH008',
    batchNumber: 'LOT-2026-008',
    productName: 'Nấm linh chi đỏ',
    productSKU: 'MTA-NM-001',
    quantity: 150,
    unit: 'kg',
    manufactureDate: '2026-01-14',
    expiryDate: '2026-07-14',
    status: 'completed',
    location: 'Kho D - Tầng 1',
    qrGenerated: true,
  },
];

export const batchStatuses = {
  pending: { label: 'Chờ xử lý', color: 'gray' },
  processing: { label: 'Đang xử lý', color: 'blue' },
  completed: { label: 'Hoàn thành', color: 'green' },
  shipped: { label: 'Đã xuất kho', color: 'purple' },
};
