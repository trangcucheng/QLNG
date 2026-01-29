'use client';

import React, { useState } from 'react';
import { StatCard } from '@/components/ui/stat-card/StatCard';
import { StatusBadge } from '@/components/ui/badge/StatusBadge';
import { Tabs } from '@/components/ui/tabs/Tabs';
import { locationsData, locationTypes } from '@/data/locations';
import { MapPin, Search, Plus, Phone, User } from 'lucide-react';

export default function LocationsPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const totalLocations = locationsData.length;
  const activeLocations = locationsData.filter((l) => l.status === 'active').length;
  const activePercent = ((activeLocations / totalLocations) * 100).toFixed(0);

  const tabs = locationTypes.map((type) => ({
    id: type.value,
    label: type.label,
    icon: <span>{type.icon}</span>,
    count:
      type.value === 'all'
        ? totalLocations
        : locationsData.filter((l) => l.type === type.value).length,
  }));

  // Filter locations
  const filteredLocations = locationsData.filter((location) => {
    const matchesSearch =
      location.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      location.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      location.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'all' || location.type === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Quản lý Vị trí
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Quản lý kho, cửa hàng, đại lý và các địa điểm khác
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
        <StatCard
          title="Tổng vị trí"
          value={totalLocations}
          subtitle="MTA-HT"
          variant="blue"
          icon={<MapPin className="w-6 h-6" />}
        />
        <StatCard
          title="Đang hoạt động"
          value={activeLocations}
          subtitle={`${activePercent}% tổng số`}
          variant="green"
        />
        <StatCard
          title="Kho"
          value={locationsData.filter((l) => l.type === 'warehouse').length}
          subtitle="Kho hàng"
          variant="blue"
        />
        <StatCard
          title="Cửa hàng"
          value={locationsData.filter((l) => l.type === 'store').length}
          subtitle="Điểm bán lẻ"
          variant="purple"
        />
      </div>

      {/* Main Content */}
      <div className="bg-white dark:bg-gray-dark rounded-xl shadow-theme-sm border border-gray-200 dark:border-gray-700">
        {/* Tabs */}
        <div className="px-6 pt-6">
          <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} variant="pills" />
        </div>

        {/* Filters */}
        <div className="p-6 space-y-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm theo tên, địa chỉ..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-success-500 text-white rounded-lg hover:bg-success-600 whitespace-nowrap">
              <Plus className="w-4 h-4" />
              <span>Thêm vị trí</span>
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex gap-3">
              <select className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option>Trạng thái</option>
                <option>Tất cả</option>
                <option>Hoạt động</option>
                <option>Không hoạt động</option>
              </select>
            </div>
            <div>
              <select className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option>Hiển thị: 10</option>
                <option>20</option>
                <option>50</option>
                <option>100</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  MÃ VỊ TRÍ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  TÊN VỊ TRÍ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  LOẠI
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  ĐỊA CHỈ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  LIÊN HỆ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  TRẠNG THÁI
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  THAO TÁC
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-dark divide-y divide-gray-200 dark:divide-gray-700">
              {filteredLocations.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <MapPin className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                    <p className="text-gray-500 dark:text-gray-400">
                      Chưa có vị trí nào
                    </p>
                  </td>
                </tr>
              ) : (
                filteredLocations.map((location) => {
                  const typeConfig = locationTypes.find((t) => t.value === location.type);
                  return (
                    <tr
                      key={location.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-medium text-brand-600 dark:text-brand-400">
                          {location.code}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-brand-100 dark:bg-brand-900 flex items-center justify-center">
                            <MapPin className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                          </div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {location.name}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                          {typeConfig?.icon} {typeConfig?.label}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-700 dark:text-gray-300 max-w-xs truncate">
                          {location.address}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1 text-sm text-gray-700 dark:text-gray-300">
                            <User className="w-4 h-4" />
                            {location.contact}
                          </div>
                          <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                            <Phone className="w-4 h-4" />
                            {location.phone}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <StatusBadge
                          label={location.status === 'active' ? 'Hoạt động' : 'Không hoạt động'}
                          variant={location.status === 'active' ? 'green' : 'gray'}
                          withDot
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button className="text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300 text-sm font-medium">
                          Chỉnh sửa
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
