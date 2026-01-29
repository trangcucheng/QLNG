export type Member = {
  id: string;
  name: string;
  email: string;
  role: "owner" | "admin" | "member" | "viewer";
  status: "active" | "inactive" | "pending";
  joinDate: string;
  avatar?: string;
};

export const members: Member[] = [
  {
    id: "M001",
    name: "Trang Nguyễn Thị Huyền",
    email: "trangcucheng@gmail.com",
    role: "owner",
    status: "active",
    joinDate: "2025-01-28"
  },
  {
    id: "M002",
    name: "Nguyễn Văn A",
    email: "nguyenvana@example.com",
    role: "admin",
    status: "active",
    joinDate: "2025-01-20"
  },
  {
    id: "M003",
    name: "Trần Thị B",
    email: "tranthib@example.com",
    role: "member",
    status: "active",
    joinDate: "2025-01-15"
  }
];

export const memberStats = {
  total: 1,
  active: 1,
  pending: 0,
  managers: 1
};
