import type { Metadata } from "next";
import { Link2, Lock } from "lucide-react";

export const metadata: Metadata = {
  title: "Blockchain | VNCX",
  description: "Quản lý dữ liệu trên Blockchain",
};

export default function BlockchainPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 p-3">
            <Link2 className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Blockchain
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Quản lý dữ liệu trên Blockchain
            </p>
          </div>
        </div>
      </div>

      {/* Coming Soon */}
      <div className="rounded-lg bg-white p-12 shadow dark:bg-gray-800">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="rounded-full bg-gradient-to-br from-purple-500 to-purple-600 p-6">
            <Lock className="h-12 w-12 text-white" />
          </div>
          <h2 className="mt-6 text-2xl font-bold text-gray-900 dark:text-white">
            Tính năng đang phát triển
          </h2>
          <p className="mt-2 max-w-md text-gray-600 dark:text-gray-400">
            Chúng tôi đang xây dựng tính năng tích hợp Blockchain để đảm bảo tính minh bạch 
            và không thể thay đổi của dữ liệu sản phẩm.
          </p>
          <div className="mt-8 grid gap-4 text-left sm:grid-cols-2">
            <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Truy xuất nguồn gốc
              </h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                Theo dõi toàn bộ hành trình sản phẩm từ sản xuất đến người tiêu dùng
              </p>
            </div>
            <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Chống giả mạo
              </h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                Dữ liệu được mã hóa và lưu trữ phân tán, không thể chỉnh sửa
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
