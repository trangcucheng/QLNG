"use client";

import { useState } from "react";
import { Search, Plus, Download, FileText } from "lucide-react";
import { certificates, certificateStats } from "@/data/certificatesData";

export default function CertificatesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredCertificates = certificates.filter((cert) => {
    const matchesSearch =
      cert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.certificateNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || cert.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700";
      case "expiring":
        return "bg-yellow-100 text-yellow-700";
      case "expired":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "Còn hiệu lực";
      case "expiring":
        return "Sắp hết hạn";
      case "expired":
        return "Hết hạn";
      default:
        return status;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500">
          <FileText className="h-7 w-7 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Giấy chứng nhận
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Quản lý các chứng nhận chất lượng và giấy phép
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Tổng chứng nhận
          </div>
          <div className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {certificateStats.total}
          </div>
          <div className="mt-1 text-sm text-gray-500">MTA-HT</div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Còn hiệu lực
          </div>
          <div className="mt-2 text-3xl font-bold text-green-600">
            {certificateStats.active}
          </div>
          <div className="mt-1 text-sm text-gray-500">0% tổng số</div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Sắp hết hạn
          </div>
          <div className="mt-2 text-3xl font-bold text-yellow-600">
            {certificateStats.expiring}
          </div>
          <div className="mt-1 text-sm text-gray-500">Trong 30 ngày</div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Hết hạn
          </div>
          <div className="mt-2 text-3xl font-bold text-red-600">
            {certificateStats.expired}
          </div>
          <div className="mt-1 text-sm text-gray-500">Cần gia hạn</div>
        </div>
      </div>

      {/* Filters and Actions */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên, số chứng nhận..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
            />
          </div>
          <button className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 font-medium text-white transition-colors hover:bg-green-700">
            <Plus className="h-5 w-5" />
            <span>Thêm</span>
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 flex gap-2 border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setStatusFilter("all")}
            className={`border-b-2 px-4 py-2 font-medium transition-colors ${
              statusFilter === "all"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            }`}
          >
            Tất cả
          </button>
          <button
            onClick={() => setStatusFilter("active")}
            className={`border-b-2 px-4 py-2 font-medium transition-colors ${
              statusFilter === "active"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            }`}
          >
            Còn hiệu lực
          </button>
          <button
            onClick={() => setStatusFilter("expiring")}
            className={`border-b-2 px-4 py-2 font-medium transition-colors ${
              statusFilter === "expiring"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            }`}
          >
            Sắp hết hạn
          </button>
          <button
            onClick={() => setStatusFilter("expired")}
            className={`border-b-2 px-4 py-2 font-medium transition-colors ${
              statusFilter === "expired"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            }`}
          >
            Hết hạn
          </button>
        </div>

        {/* Table */}
        {filteredCertificates.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-gray-200 dark:border-gray-700">
                <tr>
                  <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                    CHỨNG NHẬN
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                    SỐ CHỨNG NHẬN
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                    ĐƠN VỊ CẤP
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                    ÁP DỤNG CHO
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                    NGÀY CẤP
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                    NGÀY HẾT HẠN
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                    TRẠNG THÁI
                  </th>
                  <th className="pb-3 text-center text-sm font-medium text-gray-500 dark:text-gray-400">
                    THAO TÁC
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredCertificates.map((cert) => (
                  <tr
                    key={cert.id}
                    className="border-b border-gray-200 dark:border-gray-700"
                  >
                    <td className="py-4 text-gray-900 dark:text-white">
                      {cert.name}
                    </td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">
                      {cert.certificateNumber}
                    </td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">
                      {cert.unit}
                    </td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">
                      {cert.productionArea}
                    </td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">
                      {new Date(cert.issueDate).toLocaleDateString("vi-VN")}
                    </td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">
                      {new Date(cert.expiryDate).toLocaleDateString("vi-VN")}
                    </td>
                    <td className="py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${getStatusColor(cert.status)}`}
                      >
                        {getStatusText(cert.status)}
                      </span>
                    </td>
                    <td className="py-4 text-center">
                      <button className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
                        •••
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12">
            <FileText className="h-16 w-16 text-gray-300 dark:text-gray-600" />
            <p className="mt-4 text-gray-500 dark:text-gray-400">
              Chưa có chứng nhận nào
            </p>
            <p className="mt-1 text-sm text-gray-400 dark:text-gray-500">
              Thêm chứng nhận chất lượng để tăng độ tin cậy
            </p>
            <button className="mt-6 flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition-colors hover:bg-blue-700">
              <Plus className="h-5 w-5" />
              Thêm chứng nhận đầu tiên
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
