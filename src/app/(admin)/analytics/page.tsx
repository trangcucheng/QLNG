'use client';

import React from 'react';
import { Eye, Package, QrCode as QrIcon, MapPin } from 'lucide-react';
import { StatCard } from '@/components/ui/stat-card/StatCard';
import { useApi } from '@/hooks/useApi';
import { scanService } from '@/lib/services/scanService';
import { batchService } from '@/lib/services/batchService';
import { productService } from '@/lib/services/productService';
import { locationService } from '@/lib/services/locationService';

export default function AnalyticsPage() {
  const { data: scans, loading } = useApi(() => scanService.list({ limit: 20 }), []);
  const { data: batches } = useApi(() => batchService.list({ limit: 1 }), []);
  const { data: products } = useApi(() => productService.list({ limit: 1 }), []);
  const { data: locations } = useApi(() => locationService.list({ limit: 1 }), []);

  const logs = scans?.data ?? [];
  const totalScans = scans?.total ?? 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">Thống kê & Phân tích</h1>
        <p className="text-gray-600 dark:text-gray-400">Lượt quét QR và tổng quan hệ thống</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-6">
        <StatCard title="Tổng lượt quét QR" value={totalScans.toLocaleString('vi-VN')} variant="orange" icon={<Eye className="h-6 w-6" />} />
        <StatCard title="Sản phẩm" value={products?.total ?? 0} variant="blue" icon={<Package className="h-6 w-6" />} />
        <StatCard title="Lô hàng" value={batches?.total ?? 0} variant="green" icon={<QrIcon className="h-6 w-6" />} />
        <StatCard title="Vị trí" value={locations?.total ?? 0} variant="purple" icon={<MapPin className="h-6 w-6" />} />
      </div>

      <div className="rounded-xl border border-gray-200 bg-white shadow-theme-sm dark:border-gray-700 dark:bg-gray-dark">
        <div className="border-b border-gray-200 p-6 dark:border-gray-700">
          <h3 className="font-semibold text-gray-900 dark:text-white">Lượt quét gần đây</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
              <tr>{['THỜI ĐIỂM', 'LÔ HÀNG', 'SẢN PHẨM', 'IP', 'THIẾT BỊ'].map((h, i) => <th key={i} className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-dark">
              {loading ? (
                <tr><td colSpan={5} className="px-6 py-12 text-center text-gray-500">Đang tải...</td></tr>
              ) : logs.length === 0 ? (
                <tr><td colSpan={5} className="px-6 py-12 text-center text-gray-500">Chưa có lượt quét nào</td></tr>
              ) : logs.map((l) => (
                <tr key={l.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                  <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{l.scannedAt ? new Date(l.scannedAt).toLocaleString('vi-VN') : '—'}</td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{l.batchCode || (l.batchId ? `#${l.batchId}` : '—')}</td>
                  <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{l.productName || '—'}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{l.ipAddress || '—'}</td>
                  <td className="px-6 py-4 max-w-xs truncate text-sm text-gray-500">{l.deviceInfo || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
