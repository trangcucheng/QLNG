export type Location = {
  id: string;
  code: string;
  name: string;
  type: 'warehouse' | 'store' | 'factory' | 'distributor' | 'agent' | 'office' | 'farm' | 'other';
  address: string;
  contact: string;
  phone: string;
  status: 'active' | 'inactive';
};

export const locationsData: Location[] = [
  {
    id: 'LOC001',
    code: 'KA-01',
    name: 'Kho trung tâm A',
    type: 'warehouse',
    address: '123 Đường Nguyễn Huệ, Q1, TP.HCM',
    contact: 'Nguyễn Văn A',
    phone: '0901234567',
    status: 'active',
  },
  {
    id: 'LOC002',
    code: 'KB-01',
    name: 'Kho phân phối B',
    type: 'warehouse',
    address: '456 Lê Lợi, Q3, TP.HCM',
    contact: 'Trần Thị B',
    phone: '0902345678',
    status: 'active',
  },
  {
    id: 'LOC003',
    code: 'CH-01',
    name: 'Cửa hàng Bến Thành',
    type: 'store',
    address: '789 Đường Lê Lai, Q1, TP.HCM',
    contact: 'Phạm Văn C',
    phone: '0903456789',
    status: 'active',
  },
  {
    id: 'LOC004',
    code: 'NM-01',
    name: 'Nhà máy sản xuất',
    type: 'factory',
    address: 'KCN Tân Bình, Bình Dương',
    contact: 'Lê Thị D',
    phone: '0904567890',
    status: 'active',
  },
  {
    id: 'LOC005',
    code: 'NPP-01',
    name: 'Đại lý phân phối Miền Đông',
    type: 'distributor',
    address: '321 Xa lộ Hà Nội, Q9, TP.HCM',
    contact: 'Hoàng Văn E',
    phone: '0905678901',
    status: 'active',
  },
  {
    id: 'LOC006',
    code: 'CH-02',
    name: 'Cửa hàng Chợ Lớn',
    type: 'store',
    address: '654 Trần Hưng Đạo, Q5, TP.HCM',
    contact: 'Võ Thị F',
    phone: '0906789012',
    status: 'inactive',
  },
];

export const locationTypes = [
  { value: 'all', label: 'Tất cả', icon: '📦' },
  { value: 'warehouse', label: 'Kho', icon: '🏢' },
  { value: 'store', label: 'Cửa hàng bán lẻ', icon: '🏪' },
  { value: 'factory', label: 'Nhà máy', icon: '🏭' },
  { value: 'distributor', label: 'Trung tâm phân phối', icon: '🚚' },
  { value: 'agent', label: 'Đại lý', icon: '👥' },
  { value: 'office', label: 'Văn phòng', icon: '🏢' },
  { value: 'farm', label: 'Trang trại', icon: '🌾' },
  { value: 'other', label: 'Khác', icon: '📍' },
];
