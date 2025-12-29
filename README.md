# 💰 Ứng Dụng Quản Lý Chi Tiêu

Ứng dụng quản lý chi tiêu cá nhân hiện đại với giao diện thân thiện, tính năng báo cáo chi tiết và đồng bộ dữ liệu thời gian thực.

**Xây dựng bằng:** NestJS (Backend) + Next.js (Frontend) + PostgreSQL (Database)

**Video Demo:**

[Expense-Tracker.webm](https://github.com/user-attachments/assets/ac08514e-96a8-4fca-a308-6e566648fac9)

---

## 🎯 Tính Năng Chính

### 📊 Quản Lý Giao Dịch
- ✅ Thêm, chỉnh sửa, xóa giao dịch chi tiêu và thu nhập
- ✅ Phân loại giao dịch (Chi tiêu/Thu nhập)
- ✅ Gắn thẻ danh mục (Nhà cửa, Di chuyển, Mua sắm, v.v.)
- ✅ Tự động format số tiền với dấu phẩy (150000 → 150,000)
- ✅ Ghi chú cho từng giao dịch
- ✅ Lịch sử giao dịch gần đây

### 📈 Báo Cáo & Phân Tích
- ✅ Biểu đồ tròn (Pie Chart) chi tiêu theo danh mục
- ✅ Biểu đồ cột (Bar Chart) doanh thu theo tháng
- ✅ Tóm tắt chi tiêu theo kỳ (Hôm nay, Tuần, Tháng, Toàn bộ)
- ✅ Xuất dữ liệu CSV với định dạng tiếng Việt
- ✅ Tính toán số dư tổng cộng

### 🏷️ Quản Lý Danh Mục
- ✅ Tạo danh mục tùy chỉnh
- ✅ Chọn biểu tượng emoji cho từng danh mục
- ✅ Phân biệt danh mục chi tiêu và thu nhập
- ✅ Chỉnh sửa và xóa danh mục
- ✅ Danh mục mặc định có sẵn

### 🔐 Xác Thực & Bảo Mật
- ✅ Đăng nhập với Google OAuth 2.0
- ✅ JWT token-based authentication
- ✅ Refresh token tự động
- ✅ Logout an toàn

### 📱 Giao Diện Người Dùng
- ✅ Thiết kế responsive, thân thiện mobile
- ✅ Điều hướng thanh tab ở phía trên
- ✅ Chế độ sáng/tối
- ✅ Thông báo Toast (Sonner)
- ✅ Loading state và error handling

---

## 🚀 Cách Cài Đặt

### Yêu Cầu Hệ Thống
- **Node.js** 20 LTS trở lên
- **pnpm** (package manager nhanh và hiệu quả)
- **Docker & Docker Compose** (để chạy database)
- **Google OAuth credentials** (cho đăng nhập)

### Bước 1: Chuẩn Bị Môi Trường

```bash
# Cài đặt pnpm nếu chưa có
npm install -g pnpm

# Clone repository
git clone <repository-url>
cd expense-tracker
```

### Bước 2: Cấu Hình Backend

```bash
cd backend

# Copy file environment
cp .env.example .env

# Cấu hình trong .env:
# - JWT_SECRET: Thay đổi thành key bí mật an toàn
# - DATABASE_URL: Để nguyên nếu dùng Docker (postgresql://expense_tracker:expense_tracker_dev_password@localhost:5433/expense_tracker)
# - Các thông tin Google OAuth (GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET)

# Cài đặt dependencies
pnpm install
```

### Bước 3: Cấu Hình Frontend

```bash
cd ../frontend

# Copy file environment
cp .env.example .env.local

# Cấu hình trong .env.local:
# - NEXT_PUBLIC_API_URL=http://localhost:3001
# - NEXT_PUBLIC_GOOGLE_CLIENT_ID=<your-google-client-id>

# Cài đặt dependencies
pnpm install
```

### Bước 4: Chạy Database

```bash
# Từ thư mục gốc
docker compose up -d

# Kiểm tra database chạy
docker compose ps
```

### Bước 5: Thiết Lập Database

```bash
cd backend

# Chạy migration
pnpm prisma:migrate

# Seed dữ liệu mẫu (nếu có)
pnpm prisma:seed
```

### Bước 6: Chạy Ứng Dụng

**Terminal 1 - Backend API:**
```bash
cd backend
pnpm run start:dev
# Backend chạy tại: http://localhost:3001
```

**Terminal 2 - Frontend:**
```bash
cd frontend
pnpm run dev
# Frontend chạy tại: http://localhost:3000
```

### Bước 7: Truy Cập Ứng Dụng

Mở trình duyệt và truy cập:
- **Ứng dụng**: http://localhost:3000
- **API Documentation** (Swagger): http://localhost:3001/api/docs

---

## 📁 Cấu Trúc Thư Mục

```
expense-tracker/
├── backend/                          # Backend API (NestJS)
│   ├── src/
│   │   ├── auth/                    # Xác thực & OAuth
│   │   ├── transactions/            # Quản lý giao dịch
│   │   ├── categories/              # Quản lý danh mục
│   │   ├── reports/                 # Báo cáo & xuất dữ liệu
│   │   ├── prisma/                  # Database service
│   │   ├── common/                  # Guards, decorators, filters
│   │   └── main.ts                  # Entry point
│   ├── prisma/
│   │   ├── schema.prisma            # Schema database
│   │   ├── seed.ts                  # Dữ liệu mẫu
│   │   └── migrations/              # Database migrations
│   ├── .env                         # Environment variables
│   └── package.json
│
├── frontend/                         # Frontend (Next.js)
│   ├── src/
│   │   ├── app/                     # App routes (Next.js 14+)
│   │   │   ├── (app)/               # Routes bảo vệ
│   │   │   │   ├── dashboard/       # Trang chủ
│   │   │   │   ├── transactions/    # Quản lý giao dịch
│   │   │   │   ├── reports/         # Báo cáo
│   │   │   │   ├── categories/      # Quản lý danh mục
│   │   │   │   └── settings/        # Cài đặt
│   │   │   └── (auth)/              # Routes công khai
│   │   │       └── login/           # Đăng nhập
│   │   ├── components/              # React components
│   │   │   ├── auth/                # Auth components
│   │   │   ├── transactions/        # Transaction components
│   │   │   ├── categories/          # Category components
│   │   │   ├── reports/             # Report components
│   │   │   ├── layout/              # Layout components
│   │   │   ├── dashboard/           # Dashboard components
│   │   │   └── ui/                  # UI components (shadcn/ui)
│   │   ├── hooks/                   # Custom React hooks
│   │   ├── lib/                     # Utilities & helpers
│   │   ├── store/                   # Zustand store
│   │   ├── types/                   # TypeScript types
│   │   └── locales/                 # i18n translations
│   ├── .env.local                   # Environment variables
│   └── package.json
│
├── specs/                            # Tài liệu & Specifications
│   └── 001-expense-tracker-app/
│       ├── spec.md                  # Specification chi tiết
│       ├── plan.md                  # Implementation plan
│       ├── data-model.md            # Data model
│       ├── quickstart.md            # Quick start guide
│       ├── tasks.md                 # Tasks list
│       ├── research.md              # Research notes
│       └── contracts/               # API contracts
│
├── docker-compose.yml               # Docker configuration
├── README.md                        # File này
└── BUG_FIXES.md                    # Bug fixes log
```

---

## 🛠️ Tech Stack

### Backend
| Công Nghệ | Phiên Bản | Mục Đích |
|-----------|---------|---------|
| **NestJS** | 10+ | Framework backend |
| **TypeScript** | 5.3+ | Ngôn ngữ lập trình |
| **Prisma** | 5+ | ORM & Database |
| **PostgreSQL** | 15+ | Database |
| **Passport.js** | - | OAuth 2.0 |
| **JWT** | - | Authentication tokens |

### Frontend
| Công Nghệ | Phiên Bản | Mục Đích |
|-----------|---------|---------|
| **Next.js** | 14+ | Framework React |
| **React** | 18+ | UI Library |
| **TypeScript** | 5.3+ | Ngôn ngữ lập trình |
| **Tailwind CSS** | - | Styling |
| **shadcn/ui** | - | UI Components |
| **TanStack Query** | 5+ | Data fetching |
| **Zustand** | - | State management |
| **React Hook Form** | 7+ | Form management |
| **Zod** | - | Schema validation |
| **Sonner** | - | Toast notifications |

---

## 🔌 API Endpoints

### Authentication
```
POST   /auth/google           - Đăng nhập với Google
POST   /auth/google/callback  - Callback từ Google OAuth
GET    /auth/me              - Lấy thông tin user hiện tại
POST   /auth/refresh         - Làm mới token
POST   /auth/logout          - Đăng xuất
```

### Transactions
```
GET    /transactions         - Danh sách giao dịch (có filter & pagination)
POST   /transactions         - Tạo giao dịch mới
GET    /transactions/:id     - Lấy chi tiết giao dịch
PATCH  /transactions/:id     - Chỉnh sửa giao dịch
DELETE /transactions/:id     - Xóa giao dịch
GET    /transactions/recent  - Giao dịch gần đây (5 cái mới nhất)
```

### Categories
```
GET    /categories           - Danh sách danh mục
POST   /categories           - Tạo danh mục mới
GET    /categories/:id       - Lấy chi tiết danh mục
PATCH  /categories/:id       - Chỉnh sửa danh mục
DELETE /categories/:id       - Xóa danh mục
```

### Reports
```
GET    /reports/summary      - Tóm tắt chi tiêu theo kỳ
GET    /reports/pie-chart    - Dữ liệu biểu đồ tròn
GET    /reports/bar-chart    - Dữ liệu biểu đồ cột
GET    /reports/export-csv   - Xuất CSV
```

---

## 🔐 Bảo Mật

- ✅ **JWT Authentication**: Token-based API authentication
- ✅ **OAuth 2.0**: Đăng nhập an toàn với Google
- ✅ **CORS**: Cấu hình CORS an toàn
- ✅ **Environment Variables**: Bí mật được lưu an toàn
- ✅ **Data Validation**: Zod schemas cho validation
- ✅ **User Isolation**: Mỗi user chỉ nhìn thấy dữ liệu của mình

---

## 📝 Scripts Hữu Ích

### Backend
```bash
# Chạy ở chế độ development
pnpm run start:dev

# Build production
pnpm run build

# Chạy bản production
pnpm run start:prod

# Chạy tests
pnpm test

# Reset database
pnpm prisma:reset

# Tạo migration mới
pnpm prisma:migrate dev
```

### Frontend
```bash
# Chạy ở chế độ development
pnpm run dev

# Build production
pnpm run build

# Chạy bản production
pnpm run start

# Lint code
pnpm run lint

# Format code
pnpm run format
```

---

## 🐛 Troubleshooting

### Database không kết nối
```bash
# Kiểm tra Docker
docker compose ps

# Restart database
docker compose restart postgres

# Check logs
docker compose logs postgres
```

### Frontend không kết nối Backend
- Kiểm tra `NEXT_PUBLIC_API_URL` trong `.env.local`
- Đảm bảo backend chạy trên port 3001
- Kiểm tra CORS configuration trong backend

### OAuth không hoạt động
- Kiểm tra Google Client ID & Secret trong `.env`
- Đảm bảo redirect URI được cấu hình đúng trong Google Console

### Build error
```bash
# Clear cache và rebuild
rm -rf .next dist node_modules
pnpm install
pnpm run build
```

---

## 📚 Tài Liệu Thêm

Xem chi tiết trong thư mục [`specs/001-expense-tracker-app/`](specs/001-expense-tracker-app/):
- [Specification Chi Tiết](specs/001-expense-tracker-app/spec.md)
- [Data Model](specs/001-expense-tracker-app/data-model.md)
- [API Contracts](specs/001-expense-tracker-app/contracts/)
- [Implementation Plan](specs/001-expense-tracker-app/plan.md)

---

## 📋 Requirements Checklist

Xem [Requirements](specs/001-expense-tracker-app/checklists/requirements.md) để kiểm tra các tính năng đã implement.

---

## 🤝 Đóng Góp

Nếu bạn muốn đóng góp, vui lòng:
1. Fork repository
2. Tạo branch tính năng (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Mở Pull Request

---

## 📄 License

UNLICENSED - Private project

---

## 📞 Hỗ Trợ

Nếu gặp vấn đề, vui lòng:
- Kiểm tra file [BUG_FIXES.md](BUG_FIXES.md)
- Xem logs trong terminal
- Kiểm tra issue trên repository

---

**Phiên bản hiện tại**: 1.0.0  
**Cập nhật lần cuối**: 29 tháng 12 năm 2025
