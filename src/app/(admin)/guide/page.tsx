import type { Metadata } from "next";
import { BookOpen, Video, FileText, MessageCircle, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Hướng dẫn | VNCX",
  description: "Tài liệu và hướng dẫn sử dụng",
};

const GuideCard = ({ 
  title, 
  description, 
  icon: Icon, 
  color,
  type 
}: { 
  title: string; 
  description: string; 
  icon: any; 
  color: string;
  type: string;
}) => (
  <div className="group cursor-pointer overflow-hidden rounded-lg border border-gray-200 bg-white p-6 transition-all hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">
    <div className="flex items-start gap-4">
      <div className={`rounded-lg ${color} p-3`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {title}
          </h3>
          <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600 dark:bg-gray-700 dark:text-gray-400">
            {type}
          </span>
        </div>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          {description}
        </p>
      </div>
      <ExternalLink className="h-5 w-5 text-gray-400 transition-transform group-hover:translate-x-1" />
    </div>
  </div>
);

export default function GuidePage() {
  const guides = [
    {
      title: "Bắt đầu với VNCX",
      description: "Hướng dẫn cơ bản về cách sử dụng hệ thống VNCX",
      icon: BookOpen,
      color: "bg-blue-500",
      type: "Tài liệu"
    },
    {
      title: "Quản lý sản phẩm",
      description: "Cách tạo, chỉnh sửa và quản lý danh mục sản phẩm",
      icon: FileText,
      color: "bg-green-500",
      type: "Tài liệu"
    },
    {
      title: "Tạo và quản lý QR Code",
      description: "Video hướng dẫn tạo và theo dõi mã QR",
      icon: Video,
      color: "bg-purple-500",
      type: "Video"
    },
    {
      title: "Quản lý lô hàng",
      description: "Hướng dẫn chi tiết về quản lý lô hàng và truy xuất nguồn gốc",
      icon: FileText,
      color: "bg-orange-500",
      type: "Tài liệu"
    },
    {
      title: "Báo cáo và phân tích",
      description: "Cách tạo báo cáo và phân tích dữ liệu",
      icon: FileText,
      color: "bg-indigo-500",
      type: "Tài liệu"
    },
    {
      title: "API Documentation",
      description: "Tài liệu API cho nhà phát triển",
      icon: FileText,
      color: "bg-pink-500",
      type: "API"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 p-3">
          <BookOpen className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Hướng dẫn sử dụng
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Tài liệu và video hướng dẫn chi tiết
          </p>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 p-6 text-white">
          <BookOpen className="h-8 w-8" />
          <h3 className="mt-4 font-semibold">Tài liệu</h3>
          <p className="mt-1 text-sm opacity-90">15+ bài viết</p>
        </div>
        <div className="rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 p-6 text-white">
          <Video className="h-8 w-8" />
          <h3 className="mt-4 font-semibold">Video</h3>
          <p className="mt-1 text-sm opacity-90">8+ video</p>
        </div>
        <div className="rounded-lg bg-gradient-to-br from-green-500 to-green-600 p-6 text-white">
          <FileText className="h-8 w-8" />
          <h3 className="mt-4 font-semibold">API Docs</h3>
          <p className="mt-1 text-sm opacity-90">Đầy đủ</p>
        </div>
        <div className="rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 p-6 text-white">
          <MessageCircle className="h-8 w-8" />
          <h3 className="mt-4 font-semibold">Hỗ trợ</h3>
          <p className="mt-1 text-sm opacity-90">24/7</p>
        </div>
      </div>

      {/* Guides Grid */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
          Hướng dẫn phổ biến
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {guides.map((guide) => (
            <GuideCard
              key={guide.title}
              title={guide.title}
              description={guide.description}
              icon={guide.icon}
              color={guide.color}
              type={guide.type}
            />
          ))}
        </div>
      </div>

      {/* Support Section */}
      <div className="rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Cần thêm hỗ trợ?</h2>
            <p className="mt-2 text-blue-100">
              Đội ngũ hỗ trợ của chúng tôi luôn sẵn sàng giúp đỡ bạn
            </p>
          </div>
          <button className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-600 hover:bg-blue-50">
            Liên hệ hỗ trợ
          </button>
        </div>
      </div>
    </div>
  );
}
