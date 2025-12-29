# Data Model: Expense Tracker App

**Feature**: Expense Tracker App
**Date**: 2025-12-19
**Purpose**: Define database schema, entities, relationships và business rules

## Overview

Database sử dụng PostgreSQL với Prisma ORM. Schema design tập trung vào:

- **Data integrity**: Foreign keys, constraints, cascades
- **Performance**: Indexes cho queries thường xuyên (userId + date)
- **Flexibility**: Support custom categories, soft deletes (future)
- **Type safety**: Enums cho transaction type, category type

## Entity-Relationship Diagram

```
┌──────────────┐         ┌────────────────────┐
│     User     │         │    Transaction     │
├──────────────┤         ├────────────────────┤
│ id (PK)      │────────<│ userId (FK)        │
│ email        │         │ id (PK)            │
│ name         │         │ type               │
│ avatar       │         │ amount             │
│ currency     │         │ date               │
│ createdAt    │         │ note               │
└──────────────┘         │ categoryId (FK)    │
       │                 │ createdAt          │
       │                 │ updatedAt          │
       │                 └────────────────────┘
       │                          │
       │                          │
       │                          ↓
       │                 ┌────────────────────┐
       │                 │     Category       │
       │                 ├────────────────────┤
       └────────────────<│ userId (FK,null)   │
                         │ id (PK)            │
                         │ name               │
                         │ icon               │
                         │ color              │
                         │ type               │
                         │ isDefault          │
                         │ createdAt          │
                         └────────────────────┘
```

## Prisma Schema

```prisma
// This is your Prisma schema file
// Learn more: https://pris.ly/d/prisma-schema

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ============================================================================
// ENUMS
// ============================================================================

enum TransactionType {
  INCOME    // Thu nhập
  EXPENSE   // Chi tiêu
}

enum CategoryType {
  INCOME    // Danh mục thu nhập
  EXPENSE   // Danh mục chi tiêu
}

// ============================================================================
// MODELS
// ============================================================================

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String
  avatar    String?
  currency  String   @default("VND")

  // Relations
  transactions Transaction[]
  categories   Category[]

  // Timestamps
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("users")
}

model Transaction {
  id        String          @id @default(cuid())
  type      TransactionType
  amount    Decimal         @db.Decimal(15, 2) // Max: 9,999,999,999,999.99
  date      DateTime
  note      String?         @db.VarChar(500)

  // Foreign Keys
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  categoryId String
  category   Category @relation(fields: [categoryId], references: [id], onDelete: Restrict)

  // Timestamps
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  // Indexes
  @@index([userId, date(sort: Desc)]) // For transaction list queries
  @@index([categoryId])                // For category-based queries
  @@index([userId, type])              // For income/expense filtering

  @@map("transactions")
}

model Category {
  id        String       @id @default(cuid())
  name      String       @db.VarChar(100)
  icon      String       @db.VarChar(50)  // Emoji or icon name
  color     String       @db.VarChar(7)   // Hex color: #FF5733
  type      CategoryType
  isDefault Boolean      @default(false)  // System default categories

  // Foreign Key (null for default categories, set for user custom categories)
  userId    String?
  user      User?  @relation(fields: [userId], references: [id], onDelete: Cascade)

  // Relations
  transactions Transaction[]

  // Timestamps
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  // Unique constraint: name must be unique per user (for custom categories)
  @@unique([userId, name])
  @@index([userId, type])

  @@map("categories")
}
```

## Entity Specifications

### User Entity

**Purpose**: Lưu thông tin người dùng authenticate qua Google OAuth

**Fields**:

- `id` (String, PK): CUID - collision-resistant unique identifier
- `email` (String, Unique): Email từ Google account
- `name` (String): Display name từ Google profile
- `avatar` (String, Optional): URL ảnh đại diện từ Google
- `currency` (String, Default: "VND"): Đơn vị tiền tệ preference
- `createdAt` (DateTime): Timestamp tạo account
- `updatedAt` (DateTime): Timestamp update cuối

**Business Rules**:

- Email PHẢI unique trong hệ thống
- Currency mặc định là VND, có thể thay đổi trong Settings
- Khi xóa User, CASCADE delete tất cả Transactions và custom Categories

**Relationships**:

- One-to-Many với Transaction (một user có nhiều transactions)
- One-to-Many với Category (một user có nhiều custom categories)

### Transaction Entity

**Purpose**: Lưu thông tin giao dịch thu/chi của user

**Fields**:

- `id` (String, PK): CUID
- `type` (TransactionType Enum): INCOME hoặc EXPENSE
- `amount` (Decimal(15,2)): Số tiền, max ~10 nghìn tỷ, 2 decimal places
- `date` (DateTime): Ngày giao dịch (user có thể chọn quá khứ)
- `note` (String, Optional, Max 500 chars): Ghi chú tùy chọn
- `userId` (String, FK): Reference đến User
- `categoryId` (String, FK): Reference đến Category
- `createdAt` (DateTime): Timestamp tạo record
- `updatedAt` (DateTime): Timestamp update cuối

**Business Rules**:

- Amount PHẢI > 0 (validate ở application layer và database constraint nếu cần)
- Date KHÔNG được ở tương lai (validate ở application layer)
- Type PHẢI match với Category.type (validate ở application layer)
- Khi xóa User, CASCADE delete transactions
- Khi xóa Category, RESTRICT (không cho phép xóa nếu còn transactions) HOẶC chuyển sang category "Khác"

**Relationships**:

- Many-to-One với User
- Many-to-One với Category

**Indexes**:

- `(userId, date DESC)`: Optimize queries lấy transactions của user, sắp xếp theo date
- `(categoryId)`: Optimize queries filter by category
- `(userId, type)`: Optimize queries filter income/expense

**Query Patterns**:

```sql
-- Get recent transactions for user
SELECT * FROM transactions
WHERE userId = ?
ORDER BY date DESC
LIMIT 5;

-- Get transactions in date range
SELECT * FROM transactions
WHERE userId = ?
  AND date >= ?
  AND date <= ?
ORDER BY date DESC;

-- Calculate total balance
SELECT
  SUM(CASE WHEN type = 'INCOME' THEN amount ELSE 0 END) as totalIncome,
  SUM(CASE WHEN type = 'EXPENSE' THEN amount ELSE 0 END) as totalExpense
FROM transactions
WHERE userId = ?;
```

### Category Entity

**Purpose**: Phân loại giao dịch (default system categories + user custom categories)

**Fields**:

- `id` (String, PK): CUID
- `name` (String, Max 100 chars): Tên danh mục (ví dụ: "Ăn uống", "Lương")
- `icon` (String, Max 50 chars): Emoji (🍔) hoặc icon name từ icon library
- `color` (String, 7 chars): Hex color code (#FF5733)
- `type` (CategoryType Enum): INCOME hoặc EXPENSE
- `isDefault` (Boolean, Default: false): True nếu là system default category
- `userId` (String, FK, Optional): Null nếu default category, set nếu custom category
- `createdAt` (DateTime): Timestamp tạo record
- `updatedAt` (DateTime): Timestamp update cuối

**Business Rules**:

- Default categories có `userId = null`, `isDefault = true`
- Custom categories có `userId` set, `isDefault = false`
- Tên category PHẢI unique per user (constraint: `@@unique([userId, name])`)
- Không cho phép xóa default categories
- Không cho phép xóa category đang có transactions (RESTRICT) HOẶC chuyển transactions sang "Khác"
- Không cho phép edit default categories (enforce ở application layer)

**Relationships**:

- Many-to-One với User (optional - null cho default categories)
- One-to-Many với Transaction

**Default Categories** (seed data):

**EXPENSE Categories**:

1. Ăn uống (🍔, #FF6B6B)
2. Nhà cửa (🏠, #4ECDC4)
3. Di chuyển (🚗, #45B7D1)
4. Giải trí (🎮, #FFA07A)
5. Sức khỏe (💊, #98D8C8)
6. Mua sắm (🛍️, #F7DC6F)
7. Khác (📦, #95A5A6)

**INCOME Categories**:

1. Lương (💰, #52C41A)
2. Thưởng (🎁, #FFD93D)
3. Đầu tư (📈, #6BCB77)
4. Khác (💵, #95A5A6)

## Database Constraints

### Foreign Key Constraints

```sql
-- Transaction.userId → User.id
ALTER TABLE transactions
  ADD CONSTRAINT fk_transaction_user
  FOREIGN KEY (userId) REFERENCES users(id)
  ON DELETE CASCADE;

-- Transaction.categoryId → Category.id
ALTER TABLE transactions
  ADD CONSTRAINT fk_transaction_category
  FOREIGN KEY (categoryId) REFERENCES categories(id)
  ON DELETE RESTRICT;

-- Category.userId → User.id (optional)
ALTER TABLE categories
  ADD CONSTRAINT fk_category_user
  FOREIGN KEY (userId) REFERENCES users(id)
  ON DELETE CASCADE;
```

### Check Constraints (Optional - enforce tại application layer)

```sql
-- Ensure amount is positive
ALTER TABLE transactions
  ADD CONSTRAINT chk_amount_positive
  CHECK (amount > 0);

-- Ensure date is not in future (tricky - có thể skip, validate ở app)
-- ALTER TABLE transactions
--   ADD CONSTRAINT chk_date_not_future
--   CHECK (date <= CURRENT_DATE);
```

## Indexes Strategy

**Purpose**: Optimize common queries

1. **Transaction List Query** (`userId, date DESC`):

   - Use case: Lấy danh sách transactions của user, sắp xếp date giảm dần
   - Impact: Transactions table sẽ lớn nhất (10k+ rows per user)

2. **Category Filter** (`categoryId`):

   - Use case: Filter transactions by category
   - Impact: Joins giữa Transaction và Category

3. **Income/Expense Filter** (`userId, type`):

   - Use case: Chỉ lấy transactions type INCOME hoặc EXPENSE
   - Impact: Dashboard summary queries

4. **Category Unique Per User** (`userId, name`):
   - Use case: Prevent duplicate category names per user
   - Impact: Validation khi tạo custom category

## Data Validation Rules

### Application Layer Validation (NestJS DTOs + Zod)

**CreateTransactionDTO**:

```typescript
class CreateTransactionDto {
  @IsEnum(TransactionType)
  type: TransactionType;

  @IsNumber()
  @IsPositive({ message: "Số tiền phải lớn hơn 0" })
  amount: number;

  @IsDateString()
  @IsNotFuture({ message: "Không thể chọn ngày tương lai" })
  date: Date;

  @IsString()
  @IsOptional()
  @MaxLength(500, { message: "Ghi chú không được quá 500 ký tự" })
  note?: string;

  @IsString()
  @IsNotEmpty({ message: "Vui lòng chọn danh mục" })
  categoryId: string;
}
```

**CreateCategoryDTO**:

```typescript
class CreateCategoryDto {
  @IsString()
  @MaxLength(100, { message: "Tên danh mục không được quá 100 ký tự" })
  name: string;

  @IsString()
  icon: string;

  @IsString()
  @Matches(/^#[0-9A-F]{6}$/i, { message: "Màu phải là hex color (#FF5733)" })
  color: string;

  @IsEnum(CategoryType)
  type: CategoryType;
}
```

## Migration Strategy

### Initial Migration

```bash
# Create migration
npx prisma migrate dev --name init

# This creates:
# - prisma/migrations/YYYYMMDDHHMMSS_init/migration.sql
# - Updates prisma/schema.prisma
```

### Seed Default Categories

```typescript
// prisma/seed.ts
import { PrismaClient, CategoryType } from "@prisma/client";

const prisma = new PrismaClient();

const defaultCategories = [
  // EXPENSE Categories
  { name: "Ăn uống", icon: "🍔", color: "#FF6B6B", type: CategoryType.EXPENSE },
  { name: "Nhà cửa", icon: "🏠", color: "#4ECDC4", type: CategoryType.EXPENSE },
  {
    name: "Di chuyển",
    icon: "🚗",
    color: "#45B7D1",
    type: CategoryType.EXPENSE,
  },
  {
    name: "Giải trí",
    icon: "🎮",
    color: "#FFA07A",
    type: CategoryType.EXPENSE,
  },
  {
    name: "Sức khỏe",
    icon: "💊",
    color: "#98D8C8",
    type: CategoryType.EXPENSE,
  },
  { name: "Mua sắm", icon: "🛍️", color: "#F7DC6F", type: CategoryType.EXPENSE },
  { name: "Khác", icon: "📦", color: "#95A5A6", type: CategoryType.EXPENSE },

  // INCOME Categories
  { name: "Lương", icon: "💰", color: "#52C41A", type: CategoryType.INCOME },
  { name: "Thưởng", icon: "🎁", color: "#FFD93D", type: CategoryType.INCOME },
  { name: "Đầu tư", icon: "📈", color: "#6BCB77", type: CategoryType.INCOME },
  { name: "Khác", icon: "💵", color: "#95A5A6", type: CategoryType.INCOME },
];

async function main() {
  console.log("🌱 Seeding default categories...");

  for (const category of defaultCategories) {
    await prisma.category.upsert({
      where: {
        userId_name: { userId: null, name: category.name },
      },
      update: {},
      create: {
        ...category,
        isDefault: true,
        userId: null,
      },
    });
  }

  console.log("✅ Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

Run seed:

```bash
npx prisma db seed
```

## Performance Considerations

### Query Optimization

1. **Select Only Needed Fields**:

```typescript
// ❌ Bad: Select all fields
const transactions = await prisma.transaction.findMany({
  where: { userId },
});

// ✅ Good: Select specific fields
const transactions = await prisma.transaction.findMany({
  where: { userId },
  select: {
    id: true,
    type: true,
    amount: true,
    date: true,
    note: true,
    category: {
      select: { name: true, icon: true, color: true },
    },
  },
});
```

2. **Pagination with Cursor**:

```typescript
// Cursor-based pagination (faster than offset)
const transactions = await prisma.transaction.findMany({
  where: { userId },
  take: 20,
  skip: 1, // Skip cursor itself
  cursor: { id: lastTransactionId },
  orderBy: { date: "desc" },
});
```

3. **Aggregations**:

```typescript
// Calculate balance efficiently
const summary = await prisma.transaction.groupBy({
  by: ["type"],
  where: { userId },
  _sum: { amount: true },
});

const totalIncome = summary.find((s) => s.type === "INCOME")?._sum.amount ?? 0;
const totalExpense =
  summary.find((s) => s.type === "EXPENSE")?._sum.amount ?? 0;
const balance = totalIncome - totalExpense;
```

### Caching Strategy

```typescript
// Cache dashboard summary for 5 minutes
@UseInterceptors(CacheInterceptor)
@CacheTTL(300) // 5 minutes
@Get('summary')
async getDashboardSummary(@CurrentUser() user: User) {
  // Expensive aggregation query
  return this.reportsService.getSummary(user.id);
}
```

## Future Enhancements (Out of Scope - Phase 1)

1. **Recurring Transactions**:

   - Add `RecurringTransaction` model với fields: frequency, nextDate, endDate
   - Cron job để tự động tạo transactions

2. **Budgets**:

   - Add `Budget` model: categoryId, amount, period (monthly/yearly)
   - Track spending vs budget

3. **Multiple Accounts** (Bank accounts, Cash, Credit cards):

   - Add `Account` model
   - Transaction có `accountId` thay vì trực tiếp userId

4. **Tags**:

   - Add `Tag` model
   - Many-to-Many relationship với Transaction

5. **Attachments** (Receipts):

   - Add `Attachment` model với S3 URL
   - One-to-Many với Transaction

6. **Soft Deletes**:
   - Add `deletedAt` field
   - Không xóa physical records

## References

- [Prisma Schema Reference](https://www.prisma.io/docs/reference/api-reference/prisma-schema-reference)
- [Prisma Best Practices](https://www.prisma.io/docs/guides/performance-and-optimization)
- [PostgreSQL Data Types](https://www.postgresql.org/docs/current/datatype.html)
