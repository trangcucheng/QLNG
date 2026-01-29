import type { Metadata } from "next";
import { FileText, Package, QrCode, MapPin, Users, BarChart3, Crown } from "lucide-react";

export const metadata: Metadata = {
  title: "Báo cáo | VNCX",
  description: "Tạo và quản lý báo cáo",
};

const ReportCard = ({ 
  title, 
  description, 
  icon: Icon, 
  color,
  isPremium = false 
}: { 
  title: string; 
  description: string; 
  icon: any; 
  color: string;
  isPremium?: boolean;
}) => (
  <div className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white p-6 transition-all hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">
    {isPremium && (
      <div className="absolute right-4 top-4">
        <Crown className="h-5 w-5 text-yellow-500" />
      </div>
    )}
    <div className={`inline-flex rounded-lg ${color} p-3`}>
      <Icon className="h-6 w-6 text-white" />
    </div>
    <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
      {title}
    </h3>
    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
      {description}
    </p>
  </div>
);

const EmptyState = () => (
  <div className="rounded-lg border-2 border-dashed border-gray-300 bg-white p-12 text-center dark:border-gray-700 dark:bg-gray-800">
    <FileText className="mx-auto h-16 w-16 text-gray-400" />
    <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
      Chưa có báo cáo nào
    </h3>
    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
      Chọn loại báo cáo ở trên để bắt đầu tạo báo cáo
    </p>
  </div>
);

export default function ReportsPage() {
  const reportTypes = [
    {
      title: "Báo cáo Sản phẩm",
      description: "Tổng hợp thông tin sản phẩm, lô hàng, và lượt xem",
      icon: Package,
      color: "bg-blue-500",
      isPremium: true
    },
    {
      title: "Báo cáo Lô hàng",
      description: "Chi tiết lô hàng, ngày SX, HSD, và trạng thái",
      icon: QrCode,
      color: "bg-green-500",
      isPremium: true
    },
    {
      title: "Báo cáo Quét QR",
      description: "Thống kê lượt quét, vị trí, và xu hướng",
      icon: BarChart3,
      color: "bg-purple-500",
      isPremium: true
    },
    {
      title: "Báo cáo Vị trí",
      description: "Danh sách kho, cửa hàng và phân phối",
      icon: MapPin,
      color: "bg-orange-500",
      isPremium: true
    },
    {
      title: "Báo cáo Thành viên",
      description: "Hoạt động và quyền hạn thành viên",
      icon: Users,
      color: "bg-indigo-500",
      isPremium: true
    },
    {
      title: "Báo cáo Tổng hợp",
      description: "Tất cả thông tin trong một báo cáo",
      icon: FileText,
      color: "bg-pink-500",
      isPremium: true
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 p-3">
            <FileText className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Tạo báo cáo mới
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Chọn loại báo cáo bạn muốn tạo
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 rounded-lg bg-yellow-50 px-4 py-2 text-sm text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">
          <Crown className="h-4 w-4" />
          <span className="font-medium">Premium</span>
        </div>
      </div>

      {/* Report Types Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {reportTypes.map((report) => (
          <ReportCard
            key={report.title}
            title={report.title}
            description={report.description}
            icon={report.icon}
            color={report.color}
            isPremium={report.isPremium}
          />
        ))}
      </div>

      {/* Filters Section */}
      <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-800">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Danh sách báo cáo
          </h2>
          <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
            + Tạo báo cáo (Premium)
          </button>
        </div>

        <div className="mb-6 flex flex-wrap gap-4">
          <div className="relative flex-1 min-w-[200px]">
            <input
              type="text"
              placeholder="Tìm kiếm báo cáo..."
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700"
            />
          </div>
          
          <select className="rounded-lg border border-gray-300 px-4 py-2 text-sm dark:border-gray-600 dark:bg-gray-700">
            <option>Loại báo cáo: Tất cả loại</option>
            <option>Sản phẩm</option>
            <option>Lô hàng</option>
            <option>Quét QR</option>
            <option>Vị trí</option>
            <option>Thành viên</option>
          </select>
          
          <select className="rounded-lg border border-gray-300 px-4 py-2 text-sm dark:border-gray-600 dark:bg-gray-700">
            <option>Trạng thái: Tất cả</option>
            <option>Đang xử lý</option>
            <option>Hoàn thành</option>
            <option>Lỗi</option>
          </select>
        </div>

        {/* Reports Table */}
        <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Tên báo cáo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Loại
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Thời gian
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Định dạng
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Kích thước
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Người tạo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Trạng thái
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={8} className="px-6 py-12 text-center">
                  <EmptyState />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Hiển thị <span className="font-medium">0 / 0</span> báo cáo
          </p>
        </div>
      </div>
    </div>
  );
}
