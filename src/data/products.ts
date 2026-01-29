export type Product = {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  unit: string;
  status: 'active' | 'inactive';
  image?: string;
  createdAt: string;
  updatedAt: string;
};

export const productsData: Product[] = [
  {
    id: 'PRD001',
    sku: 'MTA-GT-001',
    name: 'Gạo ST25 Cao Cấp',
    category: 'Gạo',
    price: 25000,
    stock: 150,
    unit: 'kg',
    status: 'active',
    createdAt: '2026-01-15',
    updatedAt: '2026-01-28',
  },
  {
    id: 'PRD002',
    sku: 'MTA-GT-002',
    name: 'Gạo Jasmine Thơm',
    category: 'Gạo',
    price: 22000,
    stock: 200,
    unit: 'kg',
    status: 'active',
    createdAt: '2026-01-10',
    updatedAt: '2026-01-27',
  },
  {
    id: 'PRD003',
    sku: 'MTA-CF-001',
    name: 'Cà phê Robusta nguyên chất',
    category: 'Cà phê',
    price: 180000,
    stock: 80,
    unit: 'kg',
    status: 'active',
    createdAt: '2026-01-12',
    updatedAt: '2026-01-26',
  },
  {
    id: 'PRD004',
    sku: 'MTA-CF-002',
    name: 'Cà phê Arabica hảo hạng',
    category: 'Cà phê',
    price: 250000,
    stock: 45,
    unit: 'kg',
    status: 'active',
    createdAt: '2026-01-08',
    updatedAt: '2026-01-25',
  },
  {
    id: 'PRD005',
    sku: 'MTA-TR-001',
    name: 'Trà xanh Thái Nguyên',
    category: 'Trà',
    price: 150000,
    stock: 60,
    unit: 'kg',
    status: 'active',
    createdAt: '2026-01-14',
    updatedAt: '2026-01-28',
  },
  {
    id: 'PRD006',
    sku: 'MTA-TR-002',
    name: 'Trà ô long đặc biệt',
    category: 'Trà',
    price: 200000,
    stock: 30,
    unit: 'kg',
    status: 'inactive',
    createdAt: '2026-01-05',
    updatedAt: '2026-01-20',
  },
  {
    id: 'PRD007',
    sku: 'MTA-VG-001',
    name: 'Rau an toàn hữu cơ',
    category: 'Rau củ',
    price: 35000,
    stock: 100,
    unit: 'kg',
    status: 'active',
    createdAt: '2026-01-18',
    updatedAt: '2026-01-29',
  },
  {
    id: 'PRD008',
    sku: 'MTA-FR-001',
    name: 'Cam sành Việt Nam',
    category: 'Trái cây',
    price: 28000,
    stock: 120,
    unit: 'kg',
    status: 'active',
    createdAt: '2026-01-16',
    updatedAt: '2026-01-28',
  },
  {
    id: 'PRD009',
    sku: 'MTA-FR-002',
    name: 'Xoài cát Hòa Lộc',
    category: 'Trái cây',
    price: 55000,
    stock: 75,
    unit: 'kg',
    status: 'active',
    createdAt: '2026-01-11',
    updatedAt: '2026-01-27',
  },
  {
    id: 'PRD010',
    sku: 'MTA-NM-001',
    name: 'Nấm linh chi đỏ',
    category: 'Nấm',
    price: 320000,
    stock: 25,
    unit: 'kg',
    status: 'active',
    createdAt: '2026-01-09',
    updatedAt: '2026-01-26',
  },
];

export const categories = [
  'Tất cả',
  'Gạo',
  'Cà phê',
  'Trà',
  'Rau củ',
  'Trái cây',
  'Nấm',
  'Gia vị',
  'Thuốc',
];
