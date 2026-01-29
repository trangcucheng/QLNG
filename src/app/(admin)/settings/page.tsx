import type { Metadata } from "next";
import { Settings, Building2, Bell, Shield, CreditCard, Globe } from "lucide-react";

export const metadata: Metadata = {
  title: "Cài đặt | VNCX",
  description: "Quản lý cài đặt hệ thống",
};

const settingsSections = [
  {
    title: "Thông tin tổ chức",
    description: "Cập nhật thông tin công ty và logo",
    icon: Building2,
    color: "bg-blue-500"
  },
  {
    title: "Thông báo",
    description: "Cấu hình thông báo qua email và SMS",
    icon: Bell,
    color: "bg-green-500"
  },
  {
    title: "Bảo mật",
    description: "Quản lý mật khẩu và xác thực 2 lớp",
    icon: Shield,
    color: "bg-purple-500"
  },
  {
    title: "Thanh toán",
    description: "Quản lý gói dịch vụ và phương thức thanh toán",
    icon: CreditCard,
    color: "bg-orange-500"
  },
  {
    title: "Ngôn ngữ & Khu vực",
    description: "Chọn ngôn ngữ và múi giờ",
    icon: Globe,
    color: "bg-indigo-500"
  }
];

const SettingCard = ({ 
  title, 
  description, 
  icon: Icon, 
  color 
}: { 
  title: string; 
  description: string; 
  icon: any; 
  color: string;
}) => (
  <div className="group cursor-pointer overflow-hidden rounded-lg border border-gray-200 bg-white p-6 transition-all hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">
    <div className="flex items-start gap-4">
      <div className={`rounded-lg ${color} p-3`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {title}
        </h3>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          {description}
        </p>
      </div>
      <svg 
        className="h-5 w-5 text-gray-400 transition-transform group-hover:translate-x-1" 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </div>
  </div>
);

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 p-3">
          <Settings className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Cài đặt
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Quản lý cài đặt tài khoản và hệ thống
          </p>
        </div>
      </div>

      {/* Organization Info */}
      <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-800">
        <div className="flex items-center justify-between border-b border-gray-200 pb-4 dark:border-gray-700">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              MTA-HT
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">OWNER</p>
          </div>
          <div className="rounded-lg bg-yellow-50 px-3 py-1 text-sm font-medium text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">
            Free Plan
          </div>
        </div>
        
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Tên tổ chức
            </label>
            <p className="mt-1 text-gray-900 dark:text-white">MTA-HT</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Mã tổ chức
            </label>
            <p className="mt-1 text-gray-900 dark:text-white">mta-ht</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Email
            </label>
            <p className="mt-1 text-gray-900 dark:text-white">contact@mta-ht.com</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Số điện thoại
            </label>
            <p className="mt-1 text-gray-900 dark:text-white">+84 xxx xxx xxx</p>
          </div>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="grid gap-4 sm:grid-cols-2">
        {settingsSections.map((section) => (
          <SettingCard
            key={section.title}
            title={section.title}
            description={section.description}
            icon={section.icon}
            color={section.color}
          />
        ))}
      </div>

      {/* Danger Zone */}
      <div className="rounded-lg border-2 border-red-200 bg-red-50 p-6 dark:border-red-900/50 dark:bg-red-900/10">
        <h3 className="text-lg font-semibold text-red-900 dark:text-red-400">
          Vùng nguy hiểm
        </h3>
        <p className="mt-2 text-sm text-red-800 dark:text-red-300">
          Các hành động sau không thể hoàn tác. Vui lòng cân nhắc kỹ trước khi thực hiện.
        </p>
        <div className="mt-4 flex gap-4">
          <button className="rounded-lg border border-red-600 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-600 hover:text-white dark:border-red-400 dark:text-red-400">
            Xóa tất cả dữ liệu
          </button>
          <button className="rounded-lg border border-red-600 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-600 hover:text-white dark:border-red-400 dark:text-red-400">
            Xóa tài khoản
          </button>
        </div>
      </div>
    </div>
  );
}
