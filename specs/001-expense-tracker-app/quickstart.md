# Quickstart Guide: Expense Tracker App

**Feature**: Expense Tracker App
**Date**: 2025-12-19
**Purpose**: Hướng dẫn setup project và bắt đầu development

## Prerequisites

### Required

- **Node.js**: 20 LTS hoặc mới hơn
- **pnpm**: 8.x hoặc mới hơn (recommended) hoặc npm/yarn
- **Git**: Latest version
- **Docker** (optional): Cho PostgreSQL local

### Recommended Tools

- **VS Code**: với extensions:
  - Prisma
  - ESLint
  - Prettier
  - Tailwind CSS IntelliSense
  - TypeScript Vue Plugin (Volar)
- **PostgreSQL Client**: TablePlus, DBeaver, hoặc Prisma Studio

---

## Project Setup

### 1. Clone Repository & Install Dependencies

```bash
# Clone project
git clone <repository-url>
cd expense-tracker

# Install backend dependencies
cd backend
pnpm install

# Install frontend dependencies
cd ../frontend
pnpm install
```

### 2. Setup Database

#### Option A: Docker (Recommended cho Development)

```bash
# Từ project root
docker-compose up -d

# Verify container running
docker ps
```

File `docker-compose.yml`:

```yaml
version: "3.8"

services:
  postgres:
    image: postgres:15-alpine
    container_name: expense-tracker-db
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: expense_tracker_dev
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

#### Option B: Local PostgreSQL

```bash
# macOS
brew install postgresql@15
brew services start postgresql@15

# Ubuntu/Debian
sudo apt-get install postgresql-15
sudo systemctl start postgresql

# Create database
psql postgres
CREATE DATABASE expense_tracker_dev;
\q
```

### 3. Configure Environment Variables

#### Backend `.env`

```bash
cd backend
cp .env.example .env
```

File `.env`:

```bash
# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/expense_tracker_dev"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GOOGLE_CALLBACK_URL="http://localhost:3000/api/auth/google/callback"

# Server
PORT=3000
NODE_ENV="development"

# CORS
FRONTEND_URL="http://localhost:3001"
```

**Lấy Google OAuth Credentials**:

1. Vào [Google Cloud Console](https://console.cloud.google.com)
2. Tạo project mới hoặc chọn existing project
3. Enable Google+ API
4. Credentials → Create OAuth 2.0 Client ID
5. Authorized redirect URIs: `http://localhost:3000/api/auth/google/callback`
6. Copy Client ID và Client Secret vào `.env`

#### Frontend `.env.local`

```bash
cd ../frontend
cp .env.local.example .env.local
```

File `.env.local`:

```bash
# API Base URL
NEXT_PUBLIC_API_URL="http://localhost:3000/api"

# Google OAuth (Client ID only - safe to expose)
NEXT_PUBLIC_GOOGLE_CLIENT_ID="your-google-client-id"
```

### 4. Run Database Migrations & Seed

```bash
cd backend

# Generate Prisma Client
pnpm prisma generate

# Run migrations
pnpm prisma migrate dev

# Seed default categories
pnpm prisma db seed

# Open Prisma Studio to verify (optional)
pnpm prisma studio
```

### 5. Start Development Servers

#### Terminal 1: Backend

```bash
cd backend
pnpm run start:dev

# Should see:
# [Nest] 12345  - 12/19/2025, 10:30:00 AM     LOG [NestApplication] Nest application successfully started +2ms
# Server running on http://localhost:3000
```

#### Terminal 2: Frontend

```bash
cd frontend
pnpm run dev

# Should see:
# ▲ Next.js 14.x
# - Local:        http://localhost:3001
# - Ready in 1.5s
```

### 6. Verify Setup

1. **Backend Health**: Mở http://localhost:3000

   - Should see: `{"message": "Expense Tracker API is running"}`

2. **Frontend**: Mở http://localhost:3001

   - Should see Login page với "Đăng nhập bằng Google"

3. **API Docs** (Swagger - Optional):
   - http://localhost:3000/api-docs

---

## Development Workflow

### Backend Development

#### Project Structure

```
backend/src/
├── main.ts                   # Entry point
├── app.module.ts             # Root module
├── auth/                     # Authentication module
│   ├── auth.module.ts
│   ├── auth.service.ts
│   └── strategies/
├── transactions/             # Transactions module
├── categories/               # Categories module
├── reports/                  # Reports module
└── prisma/                   # Prisma service
```

#### Common Commands

```bash
# Development với hot reload
pnpm run start:dev

# Build cho production
pnpm run build
pnpm run start:prod

# Generate module/controller/service
nest g module transactions
nest g controller transactions
nest g service transactions

# Run tests
pnpm run test                 # Unit tests
pnpm run test:e2e             # E2E tests
pnpm run test:cov             # Coverage report

# Linting & formatting
pnpm run lint
pnpm run format

# Prisma commands
pnpm prisma studio            # Open database GUI
pnpm prisma migrate dev       # Create migration
pnpm prisma generate          # Regenerate Prisma Client
pnpm prisma db seed           # Run seed file
```

#### Adding New Endpoint

```bash
# 1. Generate resources
nest g resource users

# 2. Define DTO (Data Transfer Object)
# src/users/dto/create-user.dto.ts

# 3. Implement service
# src/users/users.service.ts

# 4. Implement controller
# src/users/users.controller.ts

# 5. Add validation
# Sử dụng class-validator decorators

# 6. Test
pnpm run test users.service.spec.ts
```

### Frontend Development

#### Project Structure

```
frontend/src/
├── app/                      # Next.js App Router
│   ├── (auth)/              # Auth routes group
│   │   └── login/
│   └── (app)/               # App routes group
│       ├── dashboard/
│       ├── transactions/
│       └── reports/
├── components/
│   ├── ui/                  # shadcn/ui components
│   ├── dashboard/
│   ├── transactions/
│   └── layout/
├── lib/
│   ├── api.ts               # API client
│   ├── utils.ts
│   └── validations.ts       # Zod schemas
├── hooks/
├── store/
└── types/
```

#### Common Commands

```bash
# Development server
pnpm run dev

# Build cho production
pnpm run build
pnpm run start                # Production server

# Linting & type checking
pnpm run lint
pnpm run type-check

# Add shadcn/ui component
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card

# Run tests
pnpm run test
pnpm run test:e2e             # Playwright E2E

# Bundle analyzer
pnpm run analyze
```

#### Adding New Page

```bash
# 1. Create page file
mkdir -p src/app/(app)/settings
touch src/app/(app)/settings/page.tsx

# 2. Implement page (Server Component by default)
# src/app/(app)/settings/page.tsx

# 3. Add navigation link
# src/components/layout/navigation.tsx

# 4. Create API queries
# src/hooks/use-settings.ts

# 5. Add types
# src/types/settings.ts
```

---

## Common Tasks

### Add New Migration

```bash
cd backend

# Edit schema.prisma
# Add new fields/models

# Generate migration
pnpm prisma migrate dev --name add_user_preferences

# Migration file created at:
# prisma/migrations/YYYYMMDDHHMMSS_add_user_preferences/migration.sql
```

### Reset Database

```bash
cd backend

# Warning: Xóa tất cả data!
pnpm prisma migrate reset

# Hoặc manual:
pnpm prisma db push --force-reset
pnpm prisma db seed
```

### Debug Queries

```typescript
// Enable Prisma query logging
// backend/src/prisma/prisma.service.ts

export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor() {
    super({
      log: ["query", "error", "warn"], // Enable query logs
    });
  }
}
```

### Test API với curl

```bash
# Login (get token)
curl -X POST http://localhost:3000/api/auth/google \
  -H "Content-Type: application/json" \
  -d '{"token": "google_id_token"}'

# Get transactions
curl http://localhost:3000/api/transactions \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"

# Create transaction
curl -X POST http://localhost:3000/api/transactions \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "EXPENSE",
    "amount": 50000,
    "date": "2025-12-15T10:30:00.000Z",
    "note": "Ăn trưa",
    "categoryId": "cm4cat001"
  }'
```

---

## Troubleshooting

### Port Already in Use

```bash
# Backend (port 3000)
lsof -ti:3000 | xargs kill -9

# Frontend (port 3001)
lsof -ti:3001 | xargs kill -9
```

### Database Connection Failed

```bash
# Check PostgreSQL running
docker ps                     # If using Docker
brew services list            # If using Homebrew (macOS)

# Test connection
psql -h localhost -p 5432 -U postgres -d expense_tracker_dev

# Check DATABASE_URL in .env
cat backend/.env | grep DATABASE_URL
```

### Prisma Client Not Generated

```bash
cd backend
pnpm prisma generate

# Restart TypeScript server in VS Code
# Cmd/Ctrl + Shift + P → "TypeScript: Restart TS Server"
```

### Node Modules Issues

```bash
# Clean install
rm -rf node_modules pnpm-lock.yaml
pnpm install

# Clear Next.js cache
cd frontend
rm -rf .next
```

### Google OAuth 401 Unauthorized

1. Check Client ID và Client Secret trong `.env`
2. Verify redirect URI trong Google Console matches `.env`
3. Check token expiry (Google tokens expire after 1 hour)
4. Try logout và login lại

---

## Production Deployment

### Backend (Railway/Render)

```bash
# Build
cd backend
pnpm run build

# Set environment variables
DATABASE_URL=postgresql://...
JWT_SECRET=production-secret-key
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
NODE_ENV=production

# Run migrations
pnpm prisma migrate deploy

# Start
pnpm run start:prod
```

### Frontend (Vercel)

```bash
# Vercel automatically detects Next.js

# Set environment variables
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api
NEXT_PUBLIC_GOOGLE_CLIENT_ID=...

# Deploy
vercel deploy --prod
```

### Database (Railway/Supabase)

- Railway: Provision PostgreSQL add-on
- Supabase: Create project, copy connection string

---

## Resources

### Documentation

- [NestJS Docs](https://docs.nestjs.com)
- [Prisma Docs](https://www.prisma.io/docs)
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)

### API Contracts

- [Auth API](./contracts/auth.md)
- [Transactions API](./contracts/transactions.md)
- [Categories API](./contracts/categories.md)
- [Reports API](./contracts/reports.md)

### Internal Docs

- [Data Model](./data-model.md)
- [Research](./research.md)
- [Spec](./spec.md)

---

## Need Help?

1. Check logs: Backend console, Frontend console, Browser DevTools
2. Review API contracts
3. Check Prisma Studio for database state
4. Test API với curl
5. Read error messages carefully (they're usually helpful!)

Happy coding! 🚀
