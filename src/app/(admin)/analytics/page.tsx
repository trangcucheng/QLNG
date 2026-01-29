import type { Metadata } from "next";
import { Package, QrCode, MapPin, Users, Eye, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "Thống kê & Phân tích | VNCX",
  description: "Tổng quan hiệu suất và xu hướng",
};

const StatCard = ({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  color, 
  trend 
}: { 
  title: string; 
  value: string | number; 
  subtitle: string; 
  icon: any; 
  color: string;
  trend?: { value: number; label: string };
}) => (
  <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-800">
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <p className="text-sm text-gray-600 dark:text-gray-400">{title}</p>
        <h3 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">{value}</h3>
        {trend && (
          <div className="mt-2 flex items-center gap-1 text-sm">
            <TrendingUp className={`h-4 w-4 ${trend.value >= 0 ? 'text-green-500' : 'text-red-500'}`} />
            <span className={trend.value >= 0 ? 'text-green-600' : 'text-red-600'}>
              {trend.value > 0 ? '+' : ''}{trend.value}
            </span>
            <span className="text-gray-500">{trend.label}</span>
          </div>
        )}
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{subtitle}</p>
      </div>
      <div className={`rounded-lg ${color} p-3`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
    </div>
  </div>
);

const ScansByDay = () => {
  const days = ['T6', 'T7', 'CN', 'T2', 'T3', 'T4', 'T5'];
  const data = [0, 0, 0, 0, 0, 0, 0];
  
  return (
    <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-800">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Lượt quét theo ngày
        </h3>
        <select className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm dark:border-gray-600 dark:bg-gray-700">
          <option>7 ngày qua</option>
          <option>30 ngày qua</option>
          <option>90 ngày qua</option>
        </select>
      </div>
      <div className="space-y-4">
        {days.map((day, index) => (
          <div key={day} className="flex items-center gap-3">
            <span className="w-8 text-sm text-gray-600 dark:text-gray-400">{day}</span>
            <div className="h-8 flex-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" 
                 style={{ width: `${data[index] || 2}%`, minWidth: '2%' }}></div>
            <span className="w-12 text-right text-sm font-medium text-gray-900 dark:text-white">
              {data[index]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const BatchStatusChart = () => {
  return (
    <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-800">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Trạng thái lô hàng
        </h3>
        <select className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm dark:border-gray-600 dark:bg-gray-700">
          <option>Phân bổ theo trạng thái</option>
        </select>
      </div>
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <QrCode className="mx-auto h-16 w-16 text-gray-300" />
          <p className="mt-4 text-gray-500">Chưa có lô hàng nào</p>
        </div>
      </div>
    </div>
  );
};

const TopProducts = () => {
  return (
    <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-800">
      <h3 className="mb-6 text-lg font-semibold text-gray-900 dark:text-white">
        Top sản phẩm được quét
      </h3>
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <QrCode className="mx-auto h-16 w-16 text-gray-300" />
          <p className="mt-4 text-gray-500">Chưa có dữ liệu quét</p>
          <p className="mt-1 text-sm text-gray-400">
            Tạo tem và chia sẻ đế bắt đầu thu thập dữ liệu
          </p>
        </div>
      </div>
    </div>
  );
};

const RecentActivity = () => {
  return (
    <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-800">
      <h3 className="mb-6 text-lg font-semibold text-gray-900 dark:text-white">
        Hoạt động gần đây
      </h3>
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Eye className="mx-auto h-16 w-16 text-gray-300" />
          <p className="mt-4 text-gray-500">Chưa có hoạt động nào</p>
        </div>
      </div>
    </div>
  );
};

const DetailedStats = () => {
  const tabs = ['Tổng quan', 'Sản phẩm', 'Lô hàng', 'Quét QR', 'Phân tích quét'];
  
  const stats = [
    { label: 'Tỷ lệ quét', value: '0%', description: 'Tem đã được quét ít nhất 1 lần', color: 'bg-green-50 text-green-600' },
    { label: 'Tăng trưởng', value: '0%', description: 'So với kỳ trước', color: 'bg-purple-50 text-purple-600' },
    { label: 'Cảnh báo', value: '0', description: 'Tem nghi ngờ giả mạo - Click xem chi tiết', color: 'bg-orange-50 text-orange-600' },
  ];
  
  return (
    <div className="rounded-lg bg-white shadow dark:bg-gray-800">
      <div className="border-b border-gray-200 p-6 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Thống kê chi tiết
        </h3>
      </div>
      
      <div className="border-b border-gray-200 dark:border-gray-700">
        <div className="flex gap-8 px-6">
          {tabs.map((tab, index) => (
            <button
              key={tab}
              className={`border-b-2 py-4 text-sm font-medium ${
                index === 0
                  ? 'border-brand-500 text-brand-600'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      
      <div className="grid gap-4 p-6 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className={`rounded-lg p-4 ${stat.color.split(' ')[0]}`}>
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <p className="text-sm font-medium">{stat.label}</p>
                <p className="mt-1 text-2xl font-bold">{stat.value}</p>
                <p className="mt-1 text-xs opacity-75">{stat.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 p-3">
            <Package className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Thống kê & Phân tích
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Tổng quan hiệu suất và xu hướng
            </p>
          </div>
        </div>
        
        <select className="rounded-lg border border-gray-300 px-4 py-2 text-sm dark:border-gray-600 dark:bg-gray-700">
          <option>30 ngày qua</option>
          <option>7 ngày qua</option>
          <option>90 ngày qua</option>
          <option>1 năm qua</option>
        </select>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard
          title="Sản phẩm"
          value="0"
          subtitle="0 so với kỳ trước"
          icon={Package}
          color="bg-blue-500"
          trend={{ value: 0, label: 'so với kỳ trước' }}
        />
        <StatCard
          title="Lô hàng"
          value="0"
          subtitle="0% tổng số"
          icon={QrCode}
          color="bg-green-500"
          trend={{ value: 0, label: 'so với kỳ trước' }}
        />
        <StatCard
          title="QR Code"
          value="0"
          subtitle="0 so với kỳ trước"
          icon={QrCode}
          color="bg-purple-500"
        />
        <StatCard
          title="Lượt quét QR"
          value="0"
          subtitle="0 so với kỳ trước"
          icon={Eye}
          color="bg-orange-500"
          trend={{ value: 0, label: 'so với kỳ trước' }}
        />
        <StatCard
          title="Thành viên"
          value="1"
          subtitle="+1 so với kỳ trước"
          icon={Users}
          color="bg-indigo-500"
          trend={{ value: 1, label: 'so với kỳ trước' }}
        />
        <StatCard
          title="Vị trí"
          value="0"
          subtitle="+0 so với kỳ trước"
          icon={MapPin}
          color="bg-pink-500"
          trend={{ value: 0, label: 'so với kỳ trước' }}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <ScansByDay />
        <BatchStatusChart />
      </div>

      {/* More Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <TopProducts />
        <RecentActivity />
      </div>

      {/* Detailed Stats */}
      <DetailedStats />
    </div>
  );
}
