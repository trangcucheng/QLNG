"use client";

import { useState } from "react";
import { Search, Plus, MapPin, Filter } from "lucide-react";
import { productionAreas, productionAreaStats } from "@/data/productionAreas";

export default function ProductionAreasPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500">
          <MapPin className="h-7 w-7 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Quản lý Vùng Sản Xuất
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Quản lý các vùng sản xuất, dây chuyền và khu vực làm việc
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Tổng vùng sản xuất
          </div>
          <div className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {productionAreaStats.total}
          </div>
          <div className="mt-1 text-sm text-gray-500">MTA-HT</div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Đang hoạt động
          </div>
          <div className="mt-2 text-3xl font-bold text-green-600">
            {productionAreaStats.active}
          </div>
          <div className="mt-1 text-sm text-gray-500">0% tổng số</div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Tổng thành viên
          </div>
          <div className="mt-2 text-3xl font-bold text-blue-600">
            {productionAreaStats.members}
          </div>
          <div className="mt-1 text-sm text-gray-500">Thành viên</div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Tổng lô hàng
          </div>
          <div className="mt-2 text-3xl font-bold text-purple-600">
            {productionAreaStats.batches}
          </div>
          <div className="mt-1 text-sm text-gray-500">Lô hàng</div>
        </div>
      </div>

      {/* Search and Actions */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên, mô tả..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
            />
          </div>

          <div className="flex gap-2">
            <select className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white">
              <option>Tất cả trạng thái</option>
              <option>Hoạt động</option>
              <option>Không hoạt động</option>
            </select>

            <span className="text-gray-600 dark:text-gray-400 py-2.5">Hiển thị:</span>

            <select className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white">
              <option>10</option>
              <option>25</option>
              <option>50</option>
            </select>

            <button className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 font-medium text-white transition-colors hover:bg-green-700">
              <Plus className="h-5 w-5" />
              <span>Thêm vùng</span>
            </button>
          </div>
        </div>

        {/* Empty State */}
        <div className="flex flex-col items-center justify-center py-12">
          <MapPin className="h-16 w-16 text-gray-300 dark:text-gray-600" />
          <p className="mt-4 text-gray-500 dark:text-gray-400">
            Không có vùng sản xuất nào
          </p>
          <button className="mt-6 flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition-colors hover:bg-blue-700">
            <Plus className="h-5 w-5" />
            Thêm vùng đầu tiên
          </button>
        </div>
      </div>
    </div>
  );
}
