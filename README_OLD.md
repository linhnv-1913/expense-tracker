# Expense Tracker App

Ứng dụng quản lý chi tiêu cá nhân với NestJS (backend) và Next.js (frontend).

## 📋 Quick Links

- [Setup Instructions](specs/001-expense-tracker-app/quickstart.md)
- [Specification](specs/001-expense-tracker-app/spec.md)
- [Implementation Plan](specs/001-expense-tracker-app/plan.md)
- [Data Model](specs/001-expense-tracker-app/data-model.md)
- [API Contracts](specs/001-expense-tracker-app/contracts/)
- [Tasks](specs/001-expense-tracker-app/tasks.md)

## 🚀 Quick Start

### Prerequisites

- Node.js 20 LTS
- pnpm (`npm install -g pnpm`)
- Docker & Docker Compose
- Google OAuth credentials

### Setup

1. **Clone repository và install dependencies**

```bash
# Backend
cd backend
cp .env.example .env
# Edit .env và thêm Google OAuth credentials
pnpm install

# Frontend
cd ../frontend
cp .env.example .env.local
# Edit .env.local và thêm Google Client ID
pnpm install
```

2. **Start PostgreSQL database**

```bash
# From root directory
docker compose up -d
```

3. **Run database migrations**

```bash
cd backend
pnpm prisma:migrate
pnpm prisma:seed
```

4. **Start development servers**

```bash
# Terminal 1 - Backend
cd backend
pnpm run start:dev

# Terminal 2 - Frontend
cd frontend
pnpm run dev
```

5. **Open application**

- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## 📁 Project Structure

```
expense-tracker/
├── backend/          # NestJS backend API
│   ├── prisma/       # Prisma schema và migrations
│   └── src/          # Source code
├── frontend/         # Next.js frontend
│   └── src/          # Source code
├── specs/            # Specifications và documentation
└── docker-compose.yml
```

## 🛠️ Tech Stack

**Backend:**

- NestJS 10+
- Prisma 5+ ORM
- PostgreSQL 15+
- Passport.js (Google OAuth)
- TypeScript 5.3+

**Frontend:**

- Next.js 14+ (App Router)
- React 18+
- Tailwind CSS + shadcn/ui
- TanStack Query
- Zustand
- React Hook Form + Zod
- TypeScript 5.3+

## 📖 Documentation

Xem chi tiết trong thư mục [`specs/001-expense-tracker-app/`](specs/001-expense-tracker-app/)

## 🔗 Constitution

Project tuân thủ [Constitution](`.specify/memory/constitution.md`) với 5 core principles:

- Code Quality First
- UX Excellence
- Vietnamese-First Documentation
- Mobile-First Approach
- Data Integrity & Security

## 📝 License

UNLICENSED - Private project
