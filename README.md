# QLNG - Hệ Thống Quản Lý Nguồn Gốc Sản Phẩm

Hệ thống quản lý và truy xuất nguồn gốc sản phẩm toàn diện được xây dựng trên **Next.js và Tailwind CSS**, cung cấp giải pháp theo dõi chuỗi cung ứng, xác thực sản phẩm, quản lý chứng chỉ chất lượng và truy xuất nguồn gốc minh bạch cho doanh nghiệp.

## Tổng Quan

QLNG (Quản Lý Nguồn Gốc) là một hệ thống truy xuất nguồn gốc sản phẩm hiện đại, giúp doanh nghiệp và người tiêu dùng theo dõi hành trình của sản phẩm từ nguồn gốc đến tay người dùng cuối. Hệ thống đảm bảo tính minh bạch, chống hàng giả và nâng cao niềm tin của khách hàng. Được xây dựng trên nền tảng công nghệ mới nhất:

* **Next.js 16.x** - Framework React với Server-Side Rendering
* **React 19** - Thư viện UI hiện đại
* **TypeScript** - Type-safe JavaScript
* **Tailwind CSS V4** - Utility-first CSS framework

## Tính Năng Chính

### � Truy Xuất Nguồn Gốc (Core Feature)
- Tạo và quản lý mã QR code độc nhất cho từng sản phẩm/lô hàng
- Theo dõi toàn bộ hành trình sản phẩm từ nguồn gốc đến người tiêu dùng
- Ghi nhận chi tiết quy trình sản xuất, chế biến, phân phối
- Xác thực sản phẩm chính hãng, chống hàng giả
- Quét QR code để xem lịch sử đầy đủ của sản phẩm
- Hiển thị thông tin minh bạch cho người tiêu dùng

### 📦 Quản Lý Sản Phẩm
- Quản lý danh mục sản phẩm đa dạng (thực phẩm, điện tử, dược phẩm, v.v.)
- Lưu trữ thông tin chi tiết: SKU, nhà sản xuất, xuất xứ
- Theo dõi kho hàng và vị trí lưu trữ
- Phân loại sản phẩm theo danh mục và nguồn gốc

### 🏭 Quản Lý Lô Hàng
- Tạo và theo dõi từng lô hàng trong chuỗi cung ứng
- Ghi nhận ngày sản xuất, hạn sử dụng, nguồn gốc nguyên liệu
- Theo dõi trạng thái vận chuyển và phân phối
- Quản lý số lượng và vị trí kho bãi theo thời gian thực

### ✅ Quản Lý Chứng Chỉ & Chất Lượng
- Lưu trữ và quản lý các chứng chỉ: ATTP, ISO, HACCP, v.v.
- Ghi nhận kết quả kiểm định từ các cơ quan có thẩm quyền
- Theo dõi hạn hiệu lực của chứng nhận
- Đính kèm tài liệu chứng từ hợp pháp
- Hiển thị chứng chỉ trong thông tin truy xuất

### 🎯 Blockchain & Bảo Mật
- Tích hợp công nghệ blockchain để bảo mật dữ liệu truy xuất
- Đảm bảo tính bất biến của thông tin nguồn gốc
- Chống giả mạo, chống làm giả lịch sử sản phẩm
- Tạo niềm tin và minh bạch cho chuỗi cung ứng
- Mỗi giao dịch được ghi nhận vĩnh viễn

### 📊 Báo Cáo & Phân Tích
- Dashboard tổng quan về lượt quét QR, sản phẩm được truy xuất
- Phân tích hành vi người tiêu dùng khi tra cứu nguồn gốc
- Báo cáo thống kê về chuỗi cung ứng
- Theo dõi hiệu quả của chương trình truy xuất nguồn gốc

### 📍 Quản Lý Vị Trí & Hành Trình
- Theo dõi vị trí địa lý của sản phẩm trong chuỗi cung ứng
- Ghi nhận các điểm chuyển giao
- Quản lý kho bãi, trung tâm phân phối
- Hiển thị bản đồ hành trình sản phẩm

## Yêu Cầu Hệ Thống

Trước khi bắt đầu, đảm bảo bạn đã cài đặt:

* **Node.js** phiên bản 18.x trở lên (khuyến nghị sử dụng Node.js 20.x)
* **npm** hoặc **yarn** package manager
* **Git** để clone repository

## Cài Đặt

### 1. Clone Repository

```bash
git clone https://github.com/your-username/QLNG.git
cd QLNG
```

### 2. Cài Đặt Dependencies

```bash
npm install
# hoặc
yarn install
```

> Lưu ý: Sử dụng flag `--legacy-peer-deps` nếu gặp lỗi peer-dependency trong quá trình cài đặt.

### 3. Khởi Động Development Server

```bash
npm run dev
# hoặc
yarn dev
```

Truy cập [http://localhost:3000](http://localhost:3000) để xem ứng dụng.

### 4. Build cho Production

```bash
npm run build
# hoặc
yarn build
```

### 5. Chạy Production Server

```bash
npm start
# hoặc
yarn start
```

## Cấu Trúc Dự Án

```
QLNG/
├── public/              # Tài nguyên tĩnh (images, icons)
├── src/
│   ├── app/            # Next.js App Router
│   │   ├── (admin)/   # Admin layout pages
│   │   │   ├── analytics/      # Trang phân tích
│   │   │   ├── blockchain/     # Tích hợp blockchain
│   │   │   ├── lo-hang/        # Quản lý lô hàng
│   │   │   ├── san-pham/       # Quản lý sản phẩm
│   │   │   ├── qr-code/        # Quản lý QR code
│   │   │   ├── quality/        # Kiểm soát chất lượng
│   │   │   ├── reports/        # Báo cáo
│   │   │   ├── vi-tri/         # Quản lý vị trí
│   │   │   └── settings/       # Cài đặt hệ thống
│   │   └── (auth)/    # Authentication pages
│   ├── components/     # React components
│   │   ├── auth/      # Authentication components
│   │   ├── charts/    # Chart components
│   │   ├── forms/     # Form components
│   │   ├── tables/    # Table components
│   │   └── ui/        # UI components (button, modal, etc.)
│   ├── context/       # React Context providers
│   ├── data/          # Mock data & types
│   │   ├── batches.ts        # Dữ liệu lô hàng
│   │   ├── products.ts       # Dữ liệu sản phẩm
│   │   ├── locations.ts      # Dữ liệu vị trí
│   │   ├── qrcodes.ts        # Dữ liệu QR code
│   │   ├── certificates.ts   # Dữ liệu chứng chỉ
│   │   └── warranties.ts     # Dữ liệu bảo hành
│   ├── hooks/         # Custom React hooks
│   └── icons/         # Icon components
├── eslint.config.mjs  # ESLint configuration
├── next.config.ts     # Next.js configuration
├── tailwind.config.js # Tailwind CSS configuration
├── tsconfig.json      # TypeScript configuration
└── package.json       # Project dependencies
```

## Công Nghệ Sử Dụng

### Frontend
- **Next.js 16** - React framework với App Router
- **React 19** - Thư viện UI
- **TypeScript** - Strongly typed JavaScript
- **Tailwind CSS V4** - Utility-first CSS framework

### UI Components & Libraries
- **@headlessui/react** - Unstyled, accessible UI components
- **@radix-ui** - High-quality UI primitives
- **Lucide React** - Beautiful icon library
- **ApexCharts** - Interactive charts
- **FullCalendar** - Calendar component
- **React Hook Form** - Form validation
- **Zod** - Schema validation

### Features Libraries
- **qrcode.react** - QR code generation
- **flatpickr** - Date picker
- **react-hot-toast** - Toast notifications
- **react-dropzone** - File upload
- **xlsx** - Excel file handling
- **@react-jvectormap** - Interactive maps

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## Hướng Dẫn Sử Dụng

### 1. Quản Lý Sản Phẩm
- Truy cập menu **"Sản phẩm"** để xem danh sách sản phẩm
- Thêm sản phẩm mới với thông tin: tên, SKU, danh mục, giá, số lượng tồn kho
- Chỉnh sửa hoặc xóa sản phẩm hiện có
- Theo dõi trạng thái và lịch sử cập nhật

### 2. Quản Lý Lô Hàng
- Truy cập menu **"Lô hàng"** để tạo và quản lý lô hàng
- Gán sản phẩm cho lô hàng
- Nhập thông tin sản xuất: ngày sản xuất, hạn sử dụng, số lượng
- Chỉ định vị trí kho lưu trữ
- Theo dõi trạng thái xử lý lô hàng

### 3. Tạo QR Code
- Từ trang lô hàng, chọn **"Tạo QR Code"**
- QR code tự động được tạo cho mỗi lô hàng
- Tải xuống hoặc in QR code
- QR code chứa thông tin truy xuất nguồn gốc đầy đủ

### 4. Kiểm Soát Chất Lượng
- Truy cập menu **"Chất lượng"** để ghi nhận kiểm tra
- Nhập kết quả kiểm định theo tiêu chuẩn
- Quản lý chứng chỉ và giấy phép
- Theo dõi lịch sử kiểm tra chất lượng

### 5. Xem Báo Cáo
- Truy cập menu **"Báo cáo"** để xem các báo cáo tổng hợp
- Dashboard Analytics hiển thị biểu đồ và thống kê
- Xuất báo cáo dưới dạng Excel/PDF
- Lọc báo cáo theo thời gian, sản phẩm, lô hàng

## Tính Năng Nổi Bật

### 🎨 Giao Diện Hiện Đại
- Responsive design, tương thích mọi thiết bị
- Dark mode / Light mode
- Sidebar có thể thu gọn
- UI components đẹp mắt và dễ sử dụng

### 📱 Responsive & Mobile-Friendly
- Tối ưu cho màn hình desktop, tablet, mobile
- Touch-friendly interface
- Progressive Web App (PWA) ready

### 🔐 Bảo Mật & Xác Thực
- Authentication & Authorization đa cấp
- Role-based access control (Nhà sản xuất, Nhà phân phối, Quản trị viên)
- Mã hóa dữ liệu nhạy cảm và QR code chống giả
- Audit trail đầy đủ cho mọi thao tác
- Xác thực 2 lớp (2FA) cho tài khoản quan trọng

### ⚡ Hiệu Năng & Trải Nghiệm
- Server-Side Rendering (SSR) cho tốc độ tải nhanh
- QR code scanning nhanh chóng, mượt mà
- Optimized cho mobile devices
- Cache thông tin để tra cứu offline

### 📊 Trực Quan Hóa & Minh Bạch
- Timeline trực quan cho hành trình sản phẩm
- Biểu đồ thống kê lượt quét, truy xuất
- Interactive dashboards cho doanh nghiệp
- Giao diện thân thiện cho người tiêu dùng cuối

## Scripts Có Sẵn

```bash
# Chạy development server
npm run dev

# Build cho production
npm run build

# Chạy production server
npm start

# Lint code
npm run lint
```

## Đóng Góp

Chúng tôi hoan nghênh mọi đóng góp để cải thiện hệ thống Quản Lý Nguồn Gốc. Để đóng góp:

1. Fork repository này
2. Tạo branch mới (`git checkout -b feature/AmazingFeature`)
3. Commit thay đổi của bạn (`git commit -m 'Add some AmazingFeature'`)
4. Push lên branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## Roadmap

### Các Tính Năng Sắp Tới
- [ ] Tích hợp API backend thực tế
- [ ] Hệ thống thông báo real-time (WebSocket)
- [ ] Mobile app (React Native)
- [ ] Tích hợp IoT sensors cho theo dõi điều kiện kho
- [ ] AI/ML cho dự đoán nhu cầu và tối ưu tồn kho
- [ ] Multi-language support (Tiếng Việt, English)
- [ ] Export/Import data từ Excel
- [ ] In nhãn và tem mã vạch
- [ ] Tích hợp thanh toán online
- [ ] API documentation với Swagger

## Hỗ Trợ

Nếu bạn gặp vấn đề hoặc có câu hỏi:

- 📧 Email: support@qlng.vn
- 📱 Hotline: 1900-xxxx
- 💬 Chat support trong ứng dụng
- 🐛 Báo lỗi qua [GitHub Issues](https://github.com/your-username/QLNG/issues)

## License

Dự án này được phát hành dưới giấy phép [MIT License](LICENSE).

## Tác Giả

Được phát triển bởi đội ngũ phát triển QLNG.

---

**Phiên bản:** 2.2.2  
**Cập nhật lần cuối:** Tháng 1, 2026  
**Tương thích:** Next.js 16.x, React 19, Node.js 18+

---

⭐ Nếu dự án này hữu ích, đừng quên cho chúng tôi một star trên GitHub!
