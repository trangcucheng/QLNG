'use client';

import React, { useState } from 'react';
import { StatCard } from '@/components/ui/stat-card/StatCard';
import { StatusBadge } from '@/components/ui/badge/StatusBadge';
import { Tabs } from '@/components/ui/tabs/Tabs';
import { batchesData, batchStatuses } from '@/data/batches';
import { Package, Search, Filter, Calendar, MapPin } from 'lucide-react';

export default function BatchesPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const totalBatches = batchesData.length;
  const activeBatches = batchesData.filter((b) => b.status !== 'pending').length;
  const activePercent = ((activeBatches / totalBatches) * 100).toFixed(0);

  const tabs = [
    { id: 'all', label: 'Tất cả', count: totalBatches },
    { id: 'pending', label: 'Chờ xử lý', count: batchesData.filter((b) => b.status === 'pending').length },
    { id: 'processing', label: 'Đang xử lý', count: batchesData.filter((b) => b.status === 'processing').length },
    { id: 'completed', label: 'Hoàn thành', count: batchesData.filter((b) => b.status === 'completed').length },
    { id: 'shipped', label: 'Đã xuất kho', count: batchesData.filter((b) => b.status === 'shipped').length },
  ];

  // Filter batches
  const filteredBatches = batchesData.filter((batch) => {
    const matchesSearch =
      batch.batchNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      batch.productName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'all' || batch.status === activeTab;
    return matchesSearch && matchesTab;
  });

  const getStatusColor = (status: string) => {
    const colors: Record<string, any> = {
      pending: 'gray',
      processing: 'blue',
      completed: 'green',
      shipped: 'purple',
    };
    return colors[status] || 'gray';
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Quản lý Lô hàng
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Quản lý và theo dõi lô hàng sản phẩm
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
        <StatCard
          title="Tổng lô hàng"
          value={totalBatches}
          subtitle="MTA-HT"
          variant="blue"
          icon={<Package className="w-6 h-6" />}
        />
        <StatCard
          title="Đang hoạt động"
          value={activeBatches}
          subtitle={`${activePercent}% tổng số`}
          variant="green"
        />
        <StatCard
          title="Tổng số lượng"
          value={0}
          subtitle="Đơn vị: kg/cái/..."
          variant="blue"
        />
        <StatCard
          title="Lượt quét QR"
          value={0}
          subtitle="Tổng lượt quét"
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
                placeholder="Tìm kiếm theo số lô, sản phẩm..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 whitespace-nowrap">
              <Filter className="w-4 h-4" />
              <span>Hướng dẫn</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            <select className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
              <option>Sản phẩm</option>
              <option>Tất cả sản phẩm</option>
            </select>
            <select className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
              <option>Vị trí</option>
              <option>Tất cả vị trí</option>
            </select>
            <select className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
              <option>Vùng sản xuất</option>
              <option>Tất cả vùng sản xuất</option>
            </select>
            <select className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
              <option>Trạng thái</option>
              <option>Tất cả trạng thái</option>
            </select>
            <div className="ml-auto">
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
                  SỐ LÔ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  LOẠI LÔ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  SẢN PHẨM
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  VÙNG SẢN XUẤT
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  NGÀY
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  SỐ LƯỢNG
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  TRẠNG THÁI
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-dark divide-y divide-gray-200 dark:divide-gray-700">
              {filteredBatches.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <Package className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                    <p className="text-gray-500 dark:text-gray-400">
                      Không có lô hàng nào
                    </p>
                  </td>
                </tr>
              ) : (
                filteredBatches.map((batch) => (
                  <tr
                    key={batch.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-brand-600 dark:text-brand-400">
                        {batch.batchNumber}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                      Phân phối
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {batch.productName}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {batch.productSKU}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1 text-sm text-gray-700 dark:text-gray-300">
                        <MapPin className="w-4 h-4" />
                        {batch.location}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1 text-sm text-gray-700 dark:text-gray-300">
                        <Calendar className="w-4 h-4" />
                        {batch.manufactureDate}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white font-medium">
                      {batch.quantity} {batch.unit}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusBadge
                        label={batchStatuses[batch.status as keyof typeof batchStatuses].label}
                        variant={getStatusColor(batch.status)}
                        withDot
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
