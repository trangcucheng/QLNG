"use client";

import { useState } from "react";
import { Search, Plus, Gift, BarChart3, Zap, Users, TrendingUp } from "lucide-react";
import { campaigns, rewards, promotionStats } from "@/data/promotions";

export default function PromotionsPage() {
  const [activeTab, setActiveTab] = useState<"campaigns" | "rewards" | "spin" | "distributed" | "points" | "customers" | "stats">("campaigns");
  const [searchQuery, setSearchQuery] = useState("");

  const tabs = [
    { id: "campaigns" as const, label: "Chiến dịch", icon: Zap },
    { id: "rewards" as const, label: "Phần thưởng", icon: Gift },
    { id: "spin" as const, label: "Vòng quay may mắn", icon: Zap },
    { id: "distributed" as const, label: "Phần thưởng đã phát", icon: Gift },
    { id: "points" as const, label: "Tích điểm", icon: TrendingUp },
    { id: "customers" as const, label: "Khách hàng", icon: Users },
    { id: "stats" as const, label: "Thống kê", icon: BarChart3 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500">
          <Gift className="h-7 w-7 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Khuyến mãi
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Quản lý các chiến dịch khuyến mãi để kích thích người dùng quét QR code
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto border-b border-gray-200 dark:border-gray-700 pb-0">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 font-medium transition-colors ${
                activeTab === tab.id
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              }`}
            >
              <Icon className="h-5 w-5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Campaigns Tab */}
      {activeTab === "campaigns" && (
        <>
          {/* Stats */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
              <div className="flex items-center gap-3">
                <Gift className="h-8 w-8 text-blue-600" />
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Tổng số
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {promotionStats.totalCampaigns}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
              <div className="flex items-center gap-3">
                <Zap className="h-8 w-8 text-green-600" />
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Đang chạy
                  </div>
                  <div className="text-2xl font-bold text-green-600">
                    {promotionStats.activeCampaigns}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
              <div className="flex items-center gap-3">
                <Gift className="h-8 w-8 text-yellow-600" />
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Đã tắt
                  </div>
                  <div className="text-2xl font-bold text-yellow-600">
                    {promotionStats.completedCampaigns}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
              <div className="flex items-center gap-3">
                <Gift className="h-8 w-8 text-red-600" />
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Hết hạn
                  </div>
                  <div className="text-2xl font-bold text-red-600">
                    {promotionStats.scheduledCampaigns}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
              <div className="flex items-center gap-3">
                <Gift className="h-8 w-8 text-gray-600" />
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Nháp
                  </div>
                  <div className="text-2xl font-bold text-gray-600">
                    {promotionStats.draftCampaigns}
                  </div>
                </div>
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
                  placeholder="Tìm kiếm chiến dịch..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                />
              </div>

              <div className="flex gap-2">
                <select className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white">
                  <option>Tất cả</option>
                  <option>Đang chạy</option>
                  <option>Đã tắt</option>
                </select>

                <select className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white">
                  <option>Tất cả</option>
                </select>
              </div>
            </div>

            {campaigns.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-gray-200 dark:border-gray-700">
                    <tr>
                      <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                        TÊN CHIẾN DỊCH
                      </th>
                      <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                        LOẠI
                      </th>
                      <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                        NGÀY BẮT ĐẦU
                      </th>
                      <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                        NGÀY KẾT THÚC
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
                    {campaigns.map((campaign) => (
                      <tr
                        key={campaign.id}
                        className="border-b border-gray-200 dark:border-gray-700"
                      >
                        <td className="py-4 text-gray-900 dark:text-white">
                          {campaign.name}
                        </td>
                        <td className="py-4 text-gray-600 dark:text-gray-400">
                          {campaign.type}
                        </td>
                        <td className="py-4 text-gray-600 dark:text-gray-400">
                          {new Date(campaign.startDate).toLocaleDateString("vi-VN")}
                        </td>
                        <td className="py-4 text-gray-600 dark:text-gray-400">
                          {new Date(campaign.endDate).toLocaleDateString("vi-VN")}
                        </td>
                        <td className="py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${
                              campaign.status === "active"
                                ? "bg-green-100 text-green-700"
                                : campaign.status === "scheduled"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {campaign.status === "active"
                              ? "Đang chạy"
                              : campaign.status === "scheduled"
                              ? "Đã lên lịch"
                              : "Hoàn thành"}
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
                <Gift className="h-16 w-16 text-gray-300 dark:text-gray-600" />
                <p className="mt-4 text-gray-500 dark:text-gray-400">
                  Chưa có chiến dịch nào
                </p>
                <button className="mt-6 flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition-colors hover:bg-blue-700">
                  <Plus className="h-5 w-5" />
                  Tạo chiến dịch đầu tiên
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* Rewards Tab */}
      {activeTab === "rewards" && (
        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Danh sách phần thưởng
            </h2>
            <button className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 font-medium text-white transition-colors hover:bg-green-700">
              <Plus className="h-5 w-5" />
              Thêm phần thưởng
            </button>
          </div>

          {rewards.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {rewards.map((reward) => (
                <div
                  key={reward.id}
                  className="rounded-lg border border-gray-200 p-4 dark:border-gray-700"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {reward.name}
                      </h3>
                      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                        {reward.type} • {reward.value}
                      </p>
                      <div className="mt-3 flex items-center gap-4 text-sm">
                        <div>
                          <span className="text-gray-600 dark:text-gray-400">
                            Số lượng:
                          </span>
                          <span className="ml-1 font-medium text-gray-900 dark:text-white">
                            {reward.quantity}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-600 dark:text-gray-400">
                            Đã nhận:
                          </span>
                          <span className="ml-1 font-medium text-gray-900 dark:text-white">
                            {reward.claimed}
                          </span>
                        </div>
                      </div>
                    </div>
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${
                        reward.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {reward.status === "active" ? "Hoạt động" : "Tạm dừng"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12">
              <Gift className="h-16 w-16 text-gray-300 dark:text-gray-600" />
              <p className="mt-4 text-gray-500 dark:text-gray-400">
                Chưa có phần thưởng nào
              </p>
            </div>
          )}
        </div>
      )}

      {/* Other Tabs - Placeholder */}
      {!["campaigns", "rewards"].includes(activeTab) && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white p-12 dark:border-gray-700 dark:bg-gray-800">
          <Gift className="h-16 w-16 text-gray-300 dark:text-gray-600" />
          <p className="mt-4 text-gray-500 dark:text-gray-400">
            {activeTab === "spin" && "Vòng quay may mắn"}
            {activeTab === "distributed" && "Phần thưởng đã phát"}
            {activeTab === "points" && "Quản lý tích điểm"}
            {activeTab === "customers" && "Danh sách khách hàng"}
            {activeTab === "stats" && "Thống kê khuyến mãi"}
          </p>
        </div>
      )}
    </div>
  );
}
