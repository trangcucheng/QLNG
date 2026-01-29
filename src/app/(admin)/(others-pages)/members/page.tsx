"use client";

import { useState } from "react";
import { Search, Plus, Users } from "lucide-react";
import { members, memberStats } from "@/data/members";

export default function MembersPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "owner":
        return { color: "bg-yellow-100 text-yellow-700", text: "👑 Chủ sở hữu" };
      case "admin":
        return { color: "bg-purple-100 text-purple-700", text: "Quản trị viên" };
      case "member":
        return { color: "bg-blue-100 text-blue-700", text: "Thành viên" };
      case "viewer":
        return { color: "bg-gray-100 text-gray-700", text: "Người xem" };
      default:
        return { color: "bg-gray-100 text-gray-700", text: role };
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return { color: "bg-green-100 text-green-700", text: "Hoạt động" };
      case "inactive":
        return { color: "bg-gray-100 text-gray-700", text: "Không hoạt động" };
      case "pending":
        return { color: "bg-yellow-100 text-yellow-700", text: "Đang chờ" };
      default:
        return { color: "bg-gray-100 text-gray-700", text: status };
    }
  };

  const filteredMembers = members.filter((member) =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500">
          <Users className="h-7 w-7 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Quản lý Thành viên
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Quản lý thành viên trong tổ chức
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Tổng thành viên
          </div>
          <div className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {memberStats.total}
          </div>
          <div className="mt-1 text-sm text-gray-500">MTA-HT</div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Đang hoạt động
          </div>
          <div className="mt-2 text-3xl font-bold text-green-600">
            {memberStats.active}
          </div>
          <div className="mt-1 text-sm text-gray-500">100% thành viên</div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Đang chờ
          </div>
          <div className="mt-2 text-3xl font-bold text-yellow-600">
            {memberStats.pending}
          </div>
          <div className="mt-1 text-sm text-gray-500">Lời mời chờ</div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Quản trị
          </div>
          <div className="mt-2 text-3xl font-bold text-red-600">
            {memberStats.managers}
          </div>
          <div className="mt-1 text-sm text-gray-500">Owners & Admins</div>
        </div>
      </div>

      {/* Search and Actions */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên, email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
            />
          </div>

          <div className="flex gap-2">
            <select className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white">
              <option>Tất cả vai trò</option>
              <option>Owner</option>
              <option>Admin</option>
              <option>Member</option>
            </select>

            <select className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white">
              <option>Tất cả</option>
              <option>Hoạt động</option>
              <option>Không hoạt động</option>
            </select>

            <span className="text-gray-600 dark:text-gray-400 py-2.5">Hiển thị:</span>

            <select className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white">
              <option>10</option>
              <option>25</option>
              <option>50</option>
            </select>

            <button className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition-colors hover:bg-blue-700">
              <Plus className="h-5 w-5" />
              <span>Mời thành viên</span>
            </button>
          </div>
        </div>

        {/* Table */}
        {filteredMembers.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-gray-200 dark:border-gray-700">
                <tr>
                  <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                    THÀNH VIÊN
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                    EMAIL
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                    VAI TRÒ
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                    TRẠNG THÁI
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">
                    NGÀY THAM GIA
                  </th>
                  <th className="pb-3 text-center text-sm font-medium text-gray-500 dark:text-gray-400">
                    THAO TÁC
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredMembers.map((member) => {
                  const roleBadge = getRoleBadge(member.role);
                  const statusBadge = getStatusBadge(member.status);
                  
                  return (
                    <tr
                      key={member.id}
                      className="border-b border-gray-200 dark:border-gray-700"
                    >
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-semibold">
                            {member.name.charAt(0)}
                          </div>
                          <div className="font-medium text-gray-900 dark:text-white">
                            {member.name}
                          </div>
                        </div>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <span className="text-gray-400">✉</span>
                          {member.email}
                        </div>
                      </td>
                      <td className="py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${roleBadge.color}`}
                        >
                          {roleBadge.text}
                        </span>
                      </td>
                      <td className="py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${statusBadge.color}`}
                        >
                          {statusBadge.text}
                        </span>
                      </td>
                      <td className="py-4 text-gray-600 dark:text-gray-400">
                        {new Date(member.joinDate).toLocaleDateString("vi-VN")}
                      </td>
                      <td className="py-4 text-center">
                        <button className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
                          •••
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12">
            <Users className="h-16 w-16 text-gray-300 dark:text-gray-600" />
            <p className="mt-4 text-gray-500 dark:text-gray-400">
              Không tìm thấy thành viên nào
            </p>
          </div>
        )}

        {/* Pagination */}
        <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-4 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-600" />
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Tổng số thành viên
            </span>
          </div>
          <div className="text-sm font-semibold text-gray-900 dark:text-white">
            Hiện thị 1 - 1 / 1
          </div>
        </div>
      </div>
    </div>
  );
}
