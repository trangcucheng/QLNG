export type Certificate = {
  id: string;
  certificateNumber: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate: string;
  appliedTo: string[];
  status: 'valid' | 'expiring' | 'expired';
  files: string[];
};

export const certificatesData: Certificate[] = [
  {
    id: 'CERT001',
    certificateNumber: 'VSATTP-2025-0123',
    name: 'Giấy chứng nhận vệ sinh an toàn thực phẩm',
    issuer: 'Sở Y tế TP.HCM',
    issueDate: '2025-01-15',
    expiryDate: '2026-01-15',
    appliedTo: ['Kho trung tâm A', 'Kho phân phối B'],
    status: 'valid',
    files: ['vsattp-certificate.pdf'],
  },
  {
    id: 'CERT002',
    certificateNumber: 'ISO-22000-2024',
    name: 'Chứng nhận ISO 22000',
    issuer: 'Tổ chức chứng nhận quốc tế',
    issueDate: '2024-06-20',
    expiryDate: '2027-06-20',
    appliedTo: ['Nhà máy sản xuất'],
    status: 'valid',
    files: ['iso-22000.pdf'],
  },
  {
    id: 'CERT003',
    certificateNumber: 'VG-ORG-2025',
    name: 'Chứng nhận sản phẩm hữu cơ',
    issuer: 'Bộ Nông nghiệp',
    issueDate: '2025-03-10',
    expiryDate: '2026-03-10',
    appliedTo: ['Trang trại A', 'Trang trại B'],
    status: 'valid',
    files: ['organic-cert.pdf'],
  },
  {
    id: 'CERT004',
    certificateNumber: 'HACCP-2024-456',
    name: 'Chứng nhận HACCP',
    issuer: 'Cục An toàn thực phẩm',
    issueDate: '2024-11-01',
    expiryDate: '2026-02-15',
    appliedTo: ['Nhà máy sản xuất'],
    status: 'expiring',
    files: ['haccp-cert.pdf'],
  },
  {
    id: 'CERT005',
    certificateNumber: 'GMP-2023-789',
    name: 'Chứng nhận GMP',
    issuer: 'Bộ Y tế',
    issueDate: '2023-08-15',
    expiryDate: '2026-01-20',
    status: 'expiring',
    appliedTo: ['Kho trung tâm A'],
    files: ['gmp-cert.pdf'],
  },
];

export const certificateStatusConfig = {
  valid: { label: 'Còn hiệu lực', color: 'green' },
  expiring: { label: 'Sắp hết hạn', color: 'orange' },
  expired: { label: 'Hết hạn', color: 'red' },
};
