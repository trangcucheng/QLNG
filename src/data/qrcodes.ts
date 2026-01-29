export type QRCode = {
  id: string;
  batchName: string;
  totalCodes: number;
  generated: number;
  scanned: number;
  printed: number;
  createdAt: string;
  status: 'draft' | 'generated' | 'printed' | 'active';
};

export const qrCodesData: QRCode[] = [
  {
    id: 'QR001',
    batchName: 'Đợt 1 - Gạo ST25',
    totalCodes: 5000,
    generated: 5000,
    scanned: 1234,
    printed: 5000,
    createdAt: '2026-01-15',
    status: 'active',
  },
  {
    id: 'QR002',
    batchName: 'Đợt 2 - Cà phê Robusta',
    totalCodes: 3000,
    generated: 3000,
    scanned: 876,
    printed: 3000,
    createdAt: '2026-01-18',
    status: 'active',
  },
  {
    id: 'QR003',
    batchName: 'Đợt 3 - Trà xanh',
    totalCodes: 2000,
    generated: 2000,
    scanned: 0,
    printed: 0,
    createdAt: '2026-01-20',
    status: 'generated',
  },
  {
    id: 'QR004',
    batchName: 'Đợt 4 - Cam sành',
    totalCodes: 4000,
    generated: 0,
    scanned: 0,
    printed: 0,
    createdAt: '2026-01-22',
    status: 'draft',
  },
  {
    id: 'QR005',
    batchName: 'Đợt 5 - Nấm linh chi',
    totalCodes: 1000,
    generated: 1000,
    scanned: 456,
    printed: 1000,
    createdAt: '2026-01-25',
    status: 'active',
  },
];

export const qrStatusConfig = {
  draft: { label: 'Đợt tạo', color: 'gray' },
  generated: { label: 'Đã tạo', color: 'blue' },
  printed: { label: 'Đã in', color: 'purple' },
  active: { label: 'Đang hoạt động', color: 'green' },
};
