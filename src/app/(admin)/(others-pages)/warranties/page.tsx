"use client";

import { useState } from "react";
import { Search, Plus, Shield, BarChart3, FileText, Wrench } from "lucide-react";
import { warranties, warrantyRequests, warrantyStats } from "@/data/warranties";

export default function WarrantyPage() {
  const [activeTab, setActiveTab] = useState<"list" | "stats" | "requests" | "technicians">("list");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredWarranties = warranties.filter((warranty) =>
    warranty.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    warranty.warrantyCode.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700";
      case "expired":
        return "bg-red-100 text-red-700";
      case "used":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "Hoạt động";
      case "expired":
        return "Hết hạn";
      case "used":
        return "Đã sử dụng";
      default:
        return status;
    }
  };

  const getRequestStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "inProgress":
        return "bg-blue-100 text-blue-700";
      case "completed":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getRequestStatusText = (status: string) => {
    switch (status) {
      case "pending":
        return "Chờ xử lý";
      case "inProgress":
        return "Đang xử lý";
      case "completed":
        return "Hoàn thành";
      case "rejected":
        return "Từ chối";
      default:
        return status;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500">
          <Shield className="h-7 w-7 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Quản lý Bảo hành
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Quản lý bảo hành sản phẩm cho khách hàng
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200 dark:border-gray-700">
        <button
          onClick={() => setActiveTab("list")}
          className={`flex items-center gap-2 border-b-2 px-4 py-3 font-medium transition-colors ${
            activeTab === "list"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          }`}
        >
          <FileText className="h-5 w-5" />
          Danh sách
        </button>
        <button
          onClick={() => setActiveTab("stats")}
          className={`flex items-center gap-2 border-b-2 px-4 py-3 font-medium transition-colors ${
            activeTab === "stats"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          }`}
        >
          <BarChart3 className="h-5 w-5" />
          Thống kê
        </button>
        <button
          onClick={() => setActiveTab("requests")}
          className={`flex items-center gap-2 border-b-2 px-4 py-3 font-medium transition-colors ${
            activeTab === "requests"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          }`}
        >
          <Shield className="h-5 w-5" />
          Yêu cầu bảo hành
        </button>
        <button
          onClick={() => setActiveTab("technicians")}
          className={`flex items-center gap-2 border-b-2 px-4 py-3 font-medium transition-colors ${
            activeTab === "technicians"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          }`}
        >
          <Wrench className="h-5 w-5" />
          Kỹ thuật viên
        </button>
      </div>

      {/* Stats Cards */}
      {activeTab === "list" && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Tổng bảo hành
              </div>
              <div className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                {warrantyStats.total}
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Đang bảo hành
              </div>
              <div className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                {warrantyStats.active}
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Đã hết hạn
              </div>
              <div className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                {warrantyStats.expired}
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Đã sử dụng
              </div>
              <div className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                {warrantyStats.used}
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Đã hủy
              </div>
              <div className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                0
              </div>
            </div>
          </div>

          {/* Search and Actions */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Tìm kiếm theo mã bảo hành, mã QR, tên khách"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                />
              </div>

              <div className="flex gap-2">
                <select className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white">
                  <option>Tất cả</option>
                  <option>Hoạt động</option>
                  <option>Hết hạn</option>
                </select>

                <select className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white">
                  <option>Tất cả sản phẩm</option>
                </select>

                <span className="text-gray-600 dark:text-gray-400 py-2.5">Lọc theo sản phẩm</span>

                <select className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white">
                  <option>10</option>
                  <option>25</option>
                  <option>50</option>
                </select>

                <button className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 font-medium text-white transition-colors hover:bg-green-700">
                  <Plus className="h-5 w-5" />
                  <span>Thêm bảo hành</span>
                </button>
              </div>
            </div>

            {/* Table */}
            {filteredWarranties.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-gray-200 dark:border-gray-700">
                    <tr>
                      <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                        MÃ BẢO HÀNH
                      </th>
                      <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                        MÃ QR
                      </th>
                      <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                        KHÁCH HÀNG
                      </th>
                      <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                        SẢN PHẨM
                      </th>
                      <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                        NGÀY MUA
                      </th>
                      <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                        THỜI HẠN
                      </th>
                      <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                        TRẠNG THÁI
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredWarranties.map((warranty) => (
                      <tr
                        key={warranty.id}
                        className="border-b border-gray-200 dark:border-gray-700"
                      >
                        <td className="py-4 text-gray-900 dark:text-white">
                          {warranty.warrantyCode}
                        </td>
                        <td className="py-4 text-gray-600 dark:text-gray-400">
                          {warranty.qrCode}
                        </td>
                        <td className="py-4">
                          <div className="text-gray-900 dark:text-white">
                            {warranty.customerName}
                          </div>
                          <div className="text-sm text-gray-500">
                            {warranty.customerPhone}
                          </div>
                        </td>
                        <td className="py-4 text-gray-600 dark:text-gray-400">
                          {warranty.productName}
                        </td>
                        <td className="py-4 text-gray-600 dark:text-gray-400">
                          {new Date(warranty.purchaseDate).toLocaleDateString("vi-VN")}
                        </td>
                        <td className="py-4 text-gray-600 dark:text-gray-400">
                          {warranty.warrantyPeriod}
                        </td>
                        <td className="py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${getStatusColor(warranty.status)}`}
                          >
                            {getStatusText(warranty.status)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12">
                <Shield className="h-16 w-16 text-gray-300 dark:text-gray-600" />
                <p className="mt-4 text-gray-500 dark:text-gray-400">
                  Chưa có bảo hành nào
                </p>
                <button className="mt-6 flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition-colors hover:bg-blue-700">
                  <Plus className="h-5 w-5" />
                  Tạo bảo hành đầu tiên
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* Requests Tab */}
      {activeTab === "requests" && (
        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Yêu cầu bảo hành
            </h2>
            <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition-colors hover:bg-blue-700">
              <Plus className="h-5 w-5" />
              Tạo yêu cầu
            </button>
          </div>

          {warrantyRequests.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-gray-200 dark:border-gray-700">
                  <tr>
                    <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                      MÃ YÊU CẦU
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                      KHÁCH HÀNG
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                      SẢN PHẨM
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                      VẤN ĐỀ
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                      NGÀY TẠO
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                      KỸ THUẬT VIÊN
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                      TRẠNG THÁI
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {warrantyRequests.map((request) => (
                    <tr
                      key={request.id}
                      className="border-b border-gray-200 dark:border-gray-700"
                    >
                      <td className="py-4 text-gray-900 dark:text-white">
                        {request.requestCode}
                      </td>
                      <td className="py-4 text-gray-600 dark:text-gray-400">
                        {request.customerName}
                      </td>
                      <td className="py-4 text-gray-600 dark:text-gray-400">
                        {request.productName}
                      </td>
                      <td className="py-4 text-gray-600 dark:text-gray-400">
                        {request.issue}
                      </td>
                      <td className="py-4 text-gray-600 dark:text-gray-400">
                        {new Date(request.requestDate).toLocaleDateString("vi-VN")}
                      </td>
                      <td className="py-4 text-gray-600 dark:text-gray-400">
                        {request.technician || "-"}
                      </td>
                      <td className="py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${getRequestStatusColor(request.status)}`}
                        >
                          {getRequestStatusText(request.status)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12">
              <Shield className="h-16 w-16 text-gray-300 dark:text-gray-600" />
              <p className="mt-4 text-gray-500 dark:text-gray-400">
                Chưa có yêu cầu bảo hành nào
              </p>
            </div>
          )}
        </div>
      )}

      {/* Other Tabs - Placeholder */}
      {(activeTab === "stats" || activeTab === "technicians") && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white p-12 dark:border-gray-700 dark:bg-gray-800">
          <BarChart3 className="h-16 w-16 text-gray-300 dark:text-gray-600" />
          <p className="mt-4 text-gray-500 dark:text-gray-400">
            {activeTab === "stats" ? "Thống kê bảo hành" : "Quản lý kỹ thuật viên"}
          </p>
        </div>
      )}
    </div>
  );
}
