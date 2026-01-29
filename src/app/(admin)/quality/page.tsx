import type { Metadata } from "next";
import { FileCheck, Filter } from "lucide-react";

export const metadata: Metadata = {
  title: "Tiêu chuẩn chất lượng | VNCX",
  description: "Quản lý các tiêu chuẩn và tiêu chí chất lượng",
};

const tabs = [
  { id: 'list', label: 'Danh sách', icon: FileCheck },
  { id: 'stats', label: 'Thống kê', icon: null },
];

export default function QualityPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 p-3">
            <FileCheck className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Tiêu chuẩn chất lượng
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Quản lý các tiêu chuẩn và tiêu chí chất lượng
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="rounded-lg bg-white shadow dark:bg-gray-800">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <div className="flex gap-8 px-6">
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                className={`flex items-center gap-2 border-b-2 py-4 text-sm font-medium ${
                  index === 0
                    ? 'border-brand-500 text-brand-600'
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                }`}
              >
                {tab.icon && <tab.icon className="h-4 w-4" />}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Search & Filters */}
          <div className="mb-6 flex flex-wrap items-center gap-4">
            <div className="relative flex-1 min-w-[300px]">
              <input
                type="text"
                placeholder="Tìm kiếm theo tên, mã tiêu chuẩn..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2 pr-10 text-sm focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700"
              />
            </div>

            <select className="rounded-lg border border-gray-300 px-4 py-2 text-sm dark:border-gray-600 dark:bg-gray-700">
              <option>Loại batch: Tất cả</option>
              <option>Batch A</option>
              <option>Batch B</option>
            </select>

            <select className="rounded-lg border border-gray-300 px-4 py-2 text-sm dark:border-gray-600 dark:bg-gray-700">
              <option>Trạng thái: Tất cả</option>
              <option>Đang áp dụng</option>
              <option>Hết hạn</option>
              <option>Nháp</option>
            </select>

            <button className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700">
              <Filter className="h-4 w-4" />
              Xóa bộ lọc
            </button>

            <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
              + Tạo tiêu chuẩn
            </button>
          </div>

          {/* Empty State */}
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 py-16 dark:border-gray-700">
            <FileCheck className="h-16 w-16 text-gray-400" />
            <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
              Chưa có tiêu chuẩn nào
            </h3>
            <button className="mt-4 rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700">
              Tạo tiêu chuẩn đầu tiên
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
