'use client';

import type { Metadata } from "next";
import React from "react";
import { StatCard } from "@/components/ui/stat-card/StatCard";
import { Package, QrCode, Eye, Users } from "lucide-react";
import { productsData } from "@/data/products";
import { batchesData } from "@/data/batches";
import { qrCodesData } from "@/data/qrcodes";
import { StatusBadge } from "@/components/ui/badge/StatusBadge";

export default function Dashboard() {
  const activeProducts = productsData.filter(p => p.status === 'active').length;
  const activeBatches = batchesData.filter(b => b.status !== 'pending').length;
  const totalQRScans = qrCodesData.reduce((sum, qr) => sum + qr.scanned, 0);

  // Recent products
  const recentProducts = productsData.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Dashboard Tổ chức
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Quản lý sản phẩm và hoạt động của tổ chức
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
        <StatCard
          title="Sản phẩm"
          value={activeProducts}
          subtitle="Chưa có sản phẩm mới"
          variant="blue"
          icon={<Package className="w-6 h-6" />}
        />
        <StatCard
          title="Lô hàng"
          value={activeBatches}
          subtitle="Chưa có lô mới"
          variant="green"
          icon={<Package className="w-6 h-6" />}
        />
        <StatCard
          title="Lượt truy xuất"
          value={totalQRScans}
          subtitle="Trong 30 ngày"
          variant="purple"
          icon={<Eye className="w-6 h-6" />}
        />
        <StatCard
          title="Thành viên"
          value={1}
          subtitle="1 thành viên"
          variant="orange"
          icon={<Users className="w-6 h-6" />}
        />
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6">
        {/* Recent Products */}
        <div className="xl:col-span-2 bg-white dark:bg-gray-dark rounded-xl shadow-theme-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Sản phẩm gần đây
              </h2>
              <a
                href="/san-pham"
                className="text-sm text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300 font-medium"
              >
                Xem tất cả →
              </a>
            </div>
          </div>
          <div className="p-6">
            {recentProducts.length === 0 ? (
              <div className="text-center py-12">
                <Package className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                <p className="text-gray-500 dark:text-gray-400 mb-4">
                  Chưa có sản phẩm nào
                </p>
                <button className="px-4 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600">
                  Tạo sản phẩm đầu tiên
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {recentProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-10 h-10 rounded-lg bg-brand-100 dark:bg-brand-900 flex items-center justify-center">
                        <Package className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 dark:text-white truncate">
                          {product.name}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          SKU: {product.sku}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="font-medium text-gray-900 dark:text-white">
                          {product.stock} {product.unit}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {product.price.toLocaleString('vi-VN')} ₫
                        </p>
                      </div>
                      <StatusBadge
                        label={product.status === 'active' ? 'Hoạt động' : 'Không hoạt động'}
                        variant={product.status === 'active' ? 'green' : 'gray'}
                        withDot
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Summary Panel */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-gray-dark rounded-xl shadow-theme-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Tóm tắt
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-100 dark:bg-brand-900 flex items-center justify-center">
                  <Package className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Sản phẩm hoạt động
                  </p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    {activeProducts}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-success-100 dark:bg-success-900 flex items-center justify-center">
                  <QrCode className="w-5 h-5 text-success-600 dark:text-success-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Lô hàng đang theo dõi
                  </p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    {activeBatches}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
                  <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Thành viên
                  </p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    1
                  </p>
                </div>
              </div>
            </div>

            <button className="w-full mt-6 px-4 py-2 border border-brand-500 text-brand-600 dark:text-brand-400 rounded-lg hover:bg-brand-50 dark:hover:bg-brand-950 transition-colors font-medium">
              Xem phân tích chi tiết →
            </button>
          </div>

          <div className="bg-white dark:bg-gray-dark rounded-xl shadow-theme-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Hoạt động gần đây
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-8">
              Chưa có hoạt động nào
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
