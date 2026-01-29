'use client';

import React, { useState } from 'react';
import { StatCard } from '@/components/ui/stat-card/StatCard';
import { StatusBadge } from '@/components/ui/badge/StatusBadge';
import { qrCodesData, qrStatusConfig } from '@/data/qrcodes';
import { QrCode, Download, Plus, Search } from 'lucide-react';

export default function QRCodePage() {
  const [searchTerm, setSearchTerm] = useState('');

  const totalQRCodes = qrCodesData.reduce((sum, qr) => sum + qr.totalCodes, 0);
  const scannedQRCodes = qrCodesData.reduce((sum, qr) => sum + qr.scanned, 0);
  const printedQRCodes = qrCodesData.reduce((sum, qr) => sum + qr.printed, 0);

  const filteredQRCodes = qrCodesData.filter((qr) =>
    qr.batchName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    const colors: Record<string, any> = {
      draft: 'gray',
      generated: 'blue',
      printed: 'purple',
      active: 'green',
    };
    return colors[status] || 'gray';
  };

  const getPercentage = (value: number, total: number) => {
    if (total === 0) return 0;
    return ((value / total) * 100).toFixed(0);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Quản lý QR Code
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Quản lý và theo dõi QR code cho lô hàng
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4 md:gap-6">
        <StatCard
          title="Tổng đợt tạo"
          value={qrCodesData.length}
          subtitle="MTA-HT"
          variant="blue"
          icon={<QrCode className="w-6 h-6" />}
        />
        <StatCard
          title="Tổng QR Code"
          value={totalQRCodes}
          subtitle="Tất cả đợt"
          variant="blue"
        />
        <StatCard
          title="Đã gán"
          value={0}
          subtitle={`0% tổng số`}
          variant="green"
        />
        <StatCard
          title="Đã in"
          value={printedQRCodes}
          subtitle={`${getPercentage(printedQRCodes, totalQRCodes)}% tổng số`}
          variant="purple"
        />
        <StatCard
          title="Đã quét"
          value={scannedQRCodes}
          subtitle={`${getPercentage(scannedQRCodes, totalQRCodes)}% tổng số`}
          variant="orange"
        />
      </div>

      {/* Main Content */}
      <div className="bg-white dark:bg-gray-dark rounded-xl shadow-theme-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 space-y-4">
          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm theo tên đợt..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300">
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Xuất Excel</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2.5 bg-brand-500 text-white rounded-lg hover:bg-brand-600">
                <Plus className="w-4 h-4" />
                <span>Tạo đợt QR Code</span>
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          {filteredQRCodes.length === 0 ? (
            <div className="text-center py-16">
              <QrCode className="w-24 h-24 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
              <p className="text-gray-500 dark:text-gray-400 mb-4">
                Chưa có đợt tạo QR code nào
              </p>
              <button className="inline-flex items-center gap-2 px-6 py-3 bg-brand-500 text-white rounded-lg hover:bg-brand-600 font-medium">
                <Plus className="w-5 h-5" />
                Tạo đợt QR Code đầu tiên
              </button>
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    TÊN ĐỢT
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    TỔNG SỐ MÃ
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    ĐÃ TẠO
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    ĐÃ IN
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    ĐÃ QUÉT
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    NGÀY TẠO
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    TRẠNG THÁI
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-dark divide-y divide-gray-200 dark:divide-gray-700">
                {filteredQRCodes.map((qr) => (
                  <tr
                    key={qr.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-brand-100 dark:bg-brand-900 flex items-center justify-center">
                          <QrCode className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                        </div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {qr.batchName}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                      {qr.totalCodes.toLocaleString('vi-VN')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                      {qr.generated.toLocaleString('vi-VN')}
                      <span className="ml-1 text-xs text-gray-500">
                        ({getPercentage(qr.generated, qr.totalCodes)}%)
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                      {qr.printed.toLocaleString('vi-VN')}
                      <span className="ml-1 text-xs text-gray-500">
                        ({getPercentage(qr.printed, qr.totalCodes)}%)
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                      {qr.scanned.toLocaleString('vi-VN')}
                      <span className="ml-1 text-xs text-gray-500">
                        ({getPercentage(qr.scanned, qr.totalCodes)}%)
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                      {qr.createdAt}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusBadge
                        label={qrStatusConfig[qr.status as keyof typeof qrStatusConfig].label}
                        variant={getStatusColor(qr.status)}
                        withDot
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
