"use client";

import { useState } from "react";
import { Search, Plus, Workflow, Filter, X } from "lucide-react";
import { processes, processStats } from "@/data/processes";

export default function ProcessesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<string[]>(["all"]);
  const [categoryFilter, setCategoryFilter] = useState("all");

  const filterOptions = [
    { id: "all", label: "Tất cả trạng thái" },
    { id: "active", label: "Đang hoạt động" },
    { id: "draft", label: "Tạm dừng" },
  ];

  const toggleFilter = (filterId: string) => {
    if (filterId === "all") {
      setActiveFilters(["all"]);
    } else {
      const newFilters = activeFilters.filter((f) => f !== "all");
      if (activeFilters.includes(filterId)) {
        setActiveFilters(newFilters.filter((f) => f !== filterId));
      } else {
        setActiveFilters([...newFilters, filterId]);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500">
          <Workflow className="h-7 w-7 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Quản lý Quy trình
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Thiết kế và quản lý các luồng vận hành chuẩn hóa
          </p>
        </div>
      </div>

      {/* Stats Cards with Badges */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="flex items-center gap-2">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Tổng Quy trình
            </div>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-xs font-medium text-blue-700">
              📚 Library
            </span>
          </div>
          <div className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {processStats.total}
          </div>
          <div className="mt-1 text-sm text-gray-500">
            Tổng số quy trình trong hệ thống
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="flex items-center gap-2">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Đang hoạt động
            </div>
            <span className="flex h-6 items-center justify-center rounded-full bg-green-100 px-2 text-xs font-medium text-green-700">
              ⚡ Active
            </span>
          </div>
          <div className="mt-2 text-3xl font-bold text-green-600">
            {processStats.active}
          </div>
          <div className="mt-1 text-sm text-gray-500">
            0% tổng số quy trình
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="flex items-center gap-2">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Số loại lô hàng trung bình
            </div>
            <span className="flex h-6 items-center justify-center rounded-full bg-purple-100 px-2 text-xs font-medium text-purple-700">
              📦 Batch Types
            </span>
          </div>
          <div className="mt-2 text-3xl font-bold text-purple-600">
            {processStats.avgBatchTypes}
          </div>
          <div className="mt-1 text-sm text-gray-500">
            Trung bình mỗi quy trình
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="flex items-center gap-2">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Tổng loại lô hàng
            </div>
            <span className="flex h-6 items-center justify-center rounded-full bg-blue-100 px-2 text-xs font-medium text-blue-700">
              🔄 Total
            </span>
          </div>
          <div className="mt-2 text-3xl font-bold text-blue-600">
            {processStats.totalBatchTypes}
          </div>
          <div className="mt-1 text-sm text-gray-500">
            Tổng số loại lô hàng trong tất cả quy trình
          </div>
        </div>
      </div>

      {/* Search, Filter and Actions */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
        <div className="mb-6 flex flex-col gap-4">
          {/* Search Bar */}
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm theo tên hoặc mô tả..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
              />
            </div>

            <select 
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            >
              <option value="all">Tất cả danh mục</option>
              <option value="production">Sản xuất</option>
              <option value="quality">Chất lượng</option>
              <option value="warehouse">Kho bãi</option>
            </select>

            <button className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600">
              <Filter className="h-5 w-5" />
              Khó mẫu
            </button>

            <button className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition-colors hover:bg-blue-700">
              <Plus className="h-5 w-5" />
              <span>Tạo Quy trình</span>
            </button>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Bộ lọc nhanh:
            </span>
            <div className="flex flex-wrap gap-2">
              {filterOptions.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => toggleFilter(filter.id)}
                  className={`flex items-center gap-1 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    activeFilters.includes(filter.id)
                      ? "bg-blue-600 text-white"
                      : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
                  }`}
                >
                  {filter.label}
                  {activeFilters.includes(filter.id) && filter.id !== "all" && (
                    <X className="h-4 w-4" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Empty State */}
        <div className="flex flex-col items-center justify-center py-12">
          <Workflow className="h-16 w-16 text-gray-300 dark:text-gray-600" />
          <p className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
            Chưa có quy trình phù hợp bộ lọc
          </p>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Thử điều chỉnh bộ lọc hoặc tạo một quy trình để bắt đầu.
          </p>
          <button className="mt-6 flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition-colors hover:bg-blue-700">
            <Plus className="h-5 w-5" />
            Tạo Quy trình đầu tiên
          </button>
        </div>
      </div>
    </div>
  );
}
