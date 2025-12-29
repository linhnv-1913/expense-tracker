---
description: "Task list for Expense Tracker App implementation"
---

# Tasks: Expense Tracker App

**Input**: Design documents from `/specs/001-expense-tracker-app/`
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/ ✅

**Ngôn ngữ / Language Note**:

- ✅ Nội dung tasks này được viết bằng tiếng Việt (theo Constitution Principle III)
- ✅ Các tên file, đường dẫn, technical terms giữ nguyên tiếng Anh
- ✅ Mô tả task (task descriptions) bằng tiếng Việt

**Constitution Reminders**:

- 🎯 **Code Quality**: Functions <30 lines, no duplication >3 lines, error handling đầy đủ
- 🎨 **UX Excellence**: Loading states, user feedback <300ms, accessibility (contrast 4.5:1, touch ≥44px)
- 📱 **Mobile-First**: Touch interactions, performance (bundle <500KB, 60fps), offline-capable
- 🔒 **Data Integrity**: Validation (amount >0), consistency checks, encryption cho sensitive data

**Tests**: Tests không bắt buộc trong phase 1. Sẽ được thêm sau khi MVP hoạt động.

**Organization**: Tasks được organize theo user story để có thể implement và test độc lập.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Có thể chạy parallel (different files, không có dependencies)
- **[Story]**: Task thuộc user story nào (US1, US2, etc.)
- Bao gồm đường dẫn file cụ thể trong mô tả

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Khởi tạo project và cấu trúc cơ bản

- [x] T001 Tạo repository structure với backend/ và frontend/ folders
- [x] T002 [P] Setup NestJS project trong backend/ với TypeScript, ESLint, Prettier config
- [x] T003 [P] Setup Next.js 14 project trong frontend/ với TypeScript, Tailwind CSS, ESLint
- [x] T004 [P] Tạo docker-compose.yml cho PostgreSQL development database
- [x] T005 Setup Prisma trong backend/prisma/schema.prisma với User, Transaction, Category models
- [x] T006 [P] Tạo .env.example files cho backend và frontend với required variables
- [x] T007 Run prisma migrate dev để tạo database tables
- [x] T008 Tạo prisma/seed.ts để seed default categories (11 categories: 7 expense, 4 income)
- [x] T009 [P] Setup shadcn/ui trong frontend với init command, configure theme
- [x] T010 [P] Tạo README.md với setup instructions (link to quickstart.md)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure PHẢI complete trước khi implement bất kỳ user story nào

**⚠️ CRITICAL**: Không có user story work có thể bắt đầu cho đến khi phase này complete

- [x] T011 Implement PrismaService trong backend/src/prisma/prisma.service.ts và prisma.module.ts
- [x] T012 [P] Setup global exception filter trong backend/src/common/filters/http-exception.filter.ts
- [x] T013 [P] Setup global validation pipe trong backend/src/main.ts với class-validator
- [x] T014 [P] Setup CORS trong backend/src/main.ts whitelist frontend URL
- [x] T015 Implement Google OAuth strategy trong backend/src/auth/strategies/google.strategy.ts với Passport
- [x] T016 Implement JWT strategy trong backend/src/auth/strategies/jwt.strategy.ts
- [x] T017 [P] Create JWT auth guard trong backend/src/auth/guards/jwt-auth.guard.ts
- [x] T018 [P] Create CurrentUser decorator trong backend/src/common/decorators/current-user.decorator.ts
- [x] T019 Implement AuthService trong backend/src/auth/auth.service.ts với login, refresh, validate methods
- [x] T020 Implement AuthController trong backend/src/auth/auth.controller.ts với POST /auth/google, GET /auth/me, POST /auth/refresh
- [x] T021 [P] Setup TanStack Query client trong frontend/src/lib/query-client.ts với default config
- [x] T022 [P] Setup Zustand auth store trong frontend/src/store/auth-store.ts
- [x] T023 [P] Create API client trong frontend/src/lib/api.ts với axios/fetch, interceptors cho auth tokens
- [x] T024 [P] Setup i18n với vi.json locale file trong frontend/src/locales/vi.json
- [x] T025 Create Zod validation schemas trong frontend/src/lib/validations.ts cho Transaction, Category forms
- [x] T026 [P] Create TypeScript types trong frontend/src/types/ (user.ts, transaction.ts, category.ts)

**Checkpoint**: ✅ Foundation ready - user story implementation có thể bắt đầu parallel

---

## Phase 3: User Story 1 - Thêm Giao Dịch Thu/Chi (Priority: P1) 🎯 MVP

**Goal**: Người dùng có thể tạo transaction mới với type, amount, category, date, note

**Independent Test**: Mở form thêm giao dịch, nhập đầy đủ thông tin, lưu, kiểm tra transaction xuất hiện

### Backend Implementation - US1

- [x] T027 [P] [US1] Create CreateTransactionDto trong backend/src/transactions/dto/create-transaction.dto.ts với validation
- [x] T028 [P] [US1] Create UpdateTransactionDto trong backend/src/transactions/dto/update-transaction.dto.ts
- [x] T029 [US1] Implement TransactionsService.create() trong backend/src/transactions/transactions.service.ts với Prisma
- [x] T030 [US1] Implement POST /transactions endpoint trong backend/src/transactions/transactions.controller.ts
- [x] T031 [US1] Add validation: check category exists và type matches transaction type trong service
- [x] T032 [US1] Add validation: amount > 0, date không được future trong DTO validators

### Frontend Implementation - US1

- [x] T033 [P] [US1] Create TransactionForm component trong frontend/src/components/transactions/transaction-form.tsx với React Hook Form
- [x] T034 [P] [US1] Create CategorySelector component trong frontend/src/components/categories/category-selector.tsx với grid layout
- [x] T035 [P] [US1] Create DatePicker wrapper component trong frontend/src/components/ui/date-picker.tsx
- [x] T036 [US1] Implement useCreateTransaction hook trong frontend/src/hooks/use-transactions.ts với TanStack Query mutation
- [x] T037 [US1] Create Add Transaction page trong frontend/src/app/(app)/transactions/new/page.tsx
- [x] T038 [US1] Implement FAB (Floating Action Button) component trong frontend/src/components/layout/fab.tsx
- [x] T039 [US1] Add FAB to app layout trong frontend/src/app/(app)/layout.tsx link to /transactions/new
- [x] T040 [US1] Add form validation với Zod schema, hiển thị error messages tiếng Việt
- [x] T041 [US1] Add toast notification "Đã thêm giao dịch" sau khi create thành công
- [x] T042 [US1] Implement optimistic update: show transaction immediately, sync sau

**Checkpoint**: ✅ User có thể thêm transaction mới. MVP core functionality hoạt động.

---

## Phase 4: User Story 2 - Xem Dashboard Tổng Quan (Priority: P1) 🎯 MVP

**Goal**: Hiển thị Total Balance, Income/Expense summary, và 5 transactions gần nhất

**Independent Test**: Sau khi thêm vài transactions, mở Dashboard kiểm tra số dư đúng và recent transactions hiển thị

### Backend Implementation - US2

- [x] T043 [P] [US2] Implement ReportsService.getSummary() trong backend/src/reports/reports.service.ts tính balance
- [x] T044 [US2] Implement GET /reports/summary endpoint trong backend/src/reports/reports.controller.ts
- [x] T045 [P] [US2] Implement TransactionsService.findRecent() trong backend/src/transactions/transactions.service.ts lấy 5 gần nhất
- [x] T046 [US2] Add query optimization: select only needed fields, include category relation
- [ ] T047 [US2] Add caching cho summary endpoint (5 phút TTL) với NestJS Cache module

### Frontend Implementation - US2

- [x] T048 [P] [US2] Create BalanceCard component trong frontend/src/components/dashboard/balance-card.tsx hiển thị Total Balance
- [x] T049 [P] [US2] Create SummaryCards component trong frontend/src/components/dashboard/summary-cards.tsx cho Income/Expense
- [x] T050 [P] [US2] Create RecentTransactions component trong frontend/src/components/dashboard/recent-transactions.tsx với list
- [x] T051 [P] [US2] Create TransactionItem component trong frontend/src/components/transactions/transaction-item.tsx
- [x] T052 [US2] Implement useDashboardSummary hook trong frontend/src/hooks/use-reports.ts
- [x] T053 [US2] Implement useRecentTransactions hook trong frontend/src/hooks/use-transactions.ts
- [x] T054 [US2] Create Dashboard page trong frontend/src/app/(app)/dashboard/page.tsx compose các components
- [x] T055 [US2] Add time filter tabs (Hôm nay, Tuần này, Tháng này) trong Dashboard
- [x] T056 [US2] Implement filter logic: update query parameters khi bấm tab
- [x] T057 [US2] Add loading skeleton states cho Balance và Recent Transactions
- [x] T058 [US2] Add empty state "Chưa có giao dịch nào" khi chưa có data

**Checkpoint**: ✅ Dashboard hiển thị overview đầy đủ. User có thể thấy tình hình tài chính ngay lập tức.

---

## Phase 5: User Story 4 - Gắn Danh Mục cho Giao Dịch (Priority: P1) 🎯 MVP

**Goal**: Transaction phải có category, hiển thị với icon và color trong list

**Independent Test**: Tạo transaction với category "Ăn uống", kiểm tra icon 🍔 và color hiển thị đúng

### Backend Implementation - US4

- [x] T059 [P] [US4] Implement CategoriesService.findAll() trong backend/src/categories/categories.service.ts
- [x] T060 [P] [US4] Implement GET /categories endpoint trong backend/src/categories/categories.controller.ts
- [x] T061 [US4] Add filter by type query parameter (INCOME/EXPENSE) trong categories endpoint
- [x] T062 [US4] Ensure seed data đã có 11 default categories với đúng icons và colors

### Frontend Implementation - US4

- [x] T063 [P] [US4] Implement useCategories hook trong frontend/src/hooks/use-categories.ts
- [x] T064 [US4] Update CategorySelector component: fetch categories từ API, group by type
- [x] T065 [US4] Add category icons rendering (emoji) trong CategorySelector
- [x] T066 [US4] Add category color pills trong TransactionItem component
- [x] T067 [US4] Update TransactionForm: load categories dựa trên transaction type (Income/Expense toggle)
- [x] T068 [US4] Add validation: category type PHẢI match transaction type trước khi submit

**Checkpoint**: ✅ Categories hoạt động đầy đủ. Transactions có visual categorization rõ ràng.

---

## Phase 6: User Story 3 - Sửa và Xóa Giao Dịch (Priority: P2)

**Goal**: User có thể edit và delete transactions đã tạo

**Independent Test**: Edit một transaction (thay đổi amount), lưu, kiểm tra Dashboard update. Delete transaction, kiểm tra số dư được hoàn lại.

### Backend Implementation - US3

- [x] T069 [P] [US3] Implement TransactionsService.findOne() trong backend/src/transactions/transactions.service.ts
- [x] T070 [P] [US3] Implement TransactionsService.update() với validation
- [x] T071 [P] [US3] Implement TransactionsService.remove() với soft/hard delete
- [x] T072 [US3] Implement GET /transactions/:id endpoint trong controller
- [x] T073 [US3] Implement PATCH /transactions/:id endpoint
- [x] T074 [US3] Implement DELETE /transactions/:id endpoint
- [x] T075 [US3] Add authorization check: user chỉ có thể edit/delete own transactions

### Frontend Implementation - US3

- [x] T076 [P] [US3] Create Edit Transaction page trong frontend/src/app/(app)/transactions/[id]/page.tsx
- [x] T077 [US3] Implement useUpdateTransaction hook với optimistic update
- [x] T078 [US3] Implement useDeleteTransaction hook
- [x] T079 [US3] Update TransactionForm component: support edit mode (pre-fill existing data)
- [x] T080 [US3] Add "Xóa" button trong edit page với confirmation dialog
- [x] T081 [US3] Create ConfirmDialog component trong frontend/src/components/ui/confirm-dialog.tsx
- [x] T082 [US3] Add navigation từ TransactionItem đến edit page (onClick)
- [x] T083 [US3] Add toast "Đã cập nhật giao dịch" và "Đã xóa giao dịch"
- [x] T084 [US3] Invalidate queries sau update/delete để refresh Dashboard và list

**Checkpoint**: ✅ Full CRUD transactions hoàn chỉnh. User có thể correct mistakes.

---

## Phase 7: User Story 5 - Lọc Danh Sách Giao Dịch (Priority: P2)

**Goal**: User có thể filter transactions theo thời gian (Tuần này, Tháng này, Custom Range)

**Independent Test**: Thêm transactions ở nhiều ngày khác nhau, apply filter "Tuần này", chỉ thấy transactions tuần này.

### Backend Implementation - US5

- [x] T085 [P] [US5] Create QueryTransactionDto trong backend/src/transactions/dto/query-transaction.dto.ts với startDate, endDate
- [x] T086 [US5] Implement TransactionsService.findAll() với filtering logic (date range, type, categoryId)
- [x] T087 [US5] Implement GET /transactions endpoint với query params support
- [x] T088 [US5] Add pagination support (page, limit) trong findAll query
- [x] T089 [US5] Add sorting support (sortBy, sortOrder) trong findAll query
- [x] T090 [US5] Return pagination metadata (total, page, totalPages) trong response

### Frontend Implementation - US5

- [x] T091 [P] [US5] Create TransactionList component trong frontend/src/components/transactions/transaction-list.tsx
- [x] T092 [P] [US5] Create TransactionFilters component trong frontend/src/components/transactions/transaction-filters.tsx
- [x] T093 [P] [US5] Create DateRangePicker component trong frontend/src/components/ui/date-range-picker.tsx
- [x] T094 [US5] Create Transaction List page trong frontend/src/app/(app)/transactions/page.tsx
- [x] T095 [US5] Implement useTransactions hook với filter parameters
- [x] T096 [US5] Add filter bottom sheet với Vaul library (Tuần này, Tháng này, Custom Range)
- [x] T097 [US5] Implement date range calculation helpers (startOfWeek, endOfWeek, etc.) trong lib/utils.ts
- [x] T098 [US5] Add filter badge hiển thị "Tuần này ×" khi filter active
- [x] T099 [US5] Add clear filter button để reset về "Tất cả"
- [x] T100 [US5] Add infinite scroll với TanStack Query infinite queries

**Checkpoint**: ✅ Users có thể filter và navigate large transaction lists efficiently.

---

## Phase 8: User Story 6 - Tìm Kiếm Giao Dịch (Priority: P3)

**Goal**: Search transactions theo keyword trong note hoặc category name

**Independent Test**: Search "cafe", chỉ thấy transactions có "cafe" trong note.

### Backend Implementation - US6

- [x] T101 [US6] Add search query parameter trong QueryTransactionDto
- [x] T102 [US6] Implement search logic trong TransactionsService.findAll(): search trong note và category.name
- [x] T103 [US6] Add case-insensitive search với Prisma contains mode

### Frontend Implementation - US6

- [x] T104 [P] [US6] Add SearchBar component trong Transaction List page
- [x] T105 [US6] Implement debounced search với useDebounce hook trong frontend/src/hooks/use-debounce.ts
- [x] T106 [US6] Update useTransactions hook: support search parameter
- [x] T107 [US6] Add "Không tìm thấy giao dịch nào" empty state
- [x] T108 [US6] Add clear search button (× icon) trong SearchBar

**Checkpoint**: ✅ Search functionality hoàn chỉnh. Users có thể find specific transactions quickly.

---

## Phase 9: User Story 7 - Xem Biểu Đồ Chi Tiêu (Priority: P2)

**Goal**: Hiển thị Pie Chart breakdown expenses by category và Bar Chart income vs expense

**Independent Test**: Thêm expenses cho nhiều categories, mở Reports, kiểm tra Pie Chart hiển thị đúng percentages.

### Backend Implementation - US7

- [x] T109 [P] [US7] Implement ReportsService.getPieChartData() trong backend/src/reports/reports.service.ts
- [x] T110 [P] [US7] Implement ReportsService.getBarChartData() tính income vs expense by period
- [x] T111 [US7] Implement GET /reports/pie-chart endpoint với period filter
- [x] T112 [US7] Implement GET /reports/bar-chart endpoint với groupBy logic
- [x] T113 [US7] Add aggregation queries với Prisma groupBy
- [x] T114 [US7] Calculate percentages với rounding to 1 decimal place

### Frontend Implementation - US7

- [x] T115 [P] [US7] Install Recharts library: pnpm add recharts
- [x] T116 [P] [US7] Create PieChartComponent trong frontend/src/components/charts/pie-chart.tsx
- [x] T117 [P] [US7] Create BarChartComponent trong frontend/src/components/charts/bar-chart.tsx
- [x] T118 [P] [US7] Create PeriodSelector component trong frontend/src/components/reports/period-selector.tsx
- [x] T119 [US7] Create Reports page trong frontend/src/app/(app)/reports/page.tsx
- [x] T120 [US7] Implement usePieChartData hook trong frontend/src/hooks/use-reports.ts
- [x] T121 [US7] Implement useBarChartData hook
- [x] T122 [US7] Add dynamic import cho charts để reduce bundle size
- [x] T123 [US7] Customize chart colors sử dụng category colors
- [x] T124 [US7] Add tooltip hiển thị exact amount và percentage
- [x] T125 [US7] Add "Top Categories" list dưới Pie Chart
- [x] T126 [US7] Add empty state "Chưa có dữ liệu" khi không có expenses

**Checkpoint**: ✅ Visual analytics hoàn chỉnh. Users có insights về spending patterns.

---

## Phase 10: User Story 8 - Quản Lý Danh Mục Tùy Chỉnh (Priority: P3)

**Goal**: Users có thể tạo custom categories với tên, icon, color riêng

**Independent Test**: Tạo category "Thú cưng" với icon 🐶, sử dụng trong transaction mới.

### Backend Implementation - US8

- [x] T127 [P] [US8] Create CreateCategoryDto trong backend/src/categories/dto/create-category.dto.ts
- [x] T128 [P] [US8] Create UpdateCategoryDto
- [x] T129 [US8] Implement CategoriesService.create() với validation (unique name per user)
- [x] T130 [US8] Implement CategoriesService.update() với check isDefault = false
- [x] T131 [US8] Implement CategoriesService.remove() với check has transactions và isDefault = false
- [x] T132 [US8] Implement POST /categories endpoint
- [x] T133 [US8] Implement PATCH /categories/:id endpoint
- [x] T134 [US8] Implement DELETE /categories/:id endpoint
- [x] T135 [US8] Add validation: không cho delete category có transactions (return 409 Conflict)

### Frontend Implementation - US8

- [x] T136 [P] [US8] Create CategoryForm component trong frontend/src/components/categories/category-form.tsx
- [x] T137 [P] [US8] Create EmojiPicker component trong frontend/src/components/ui/emoji-picker.tsx
- [x] T138 [P] [US8] Create ColorPicker component trong frontend/src/components/ui/color-picker.tsx
- [x] T139 [US8] Create Category Management page trong frontend/src/app/(app)/categories/page.tsx
- [x] T140 [US8] Implement useCreateCategory, useUpdateCategory, useDeleteCategory hooks
- [x] T141 [US8] Add category list với edit/delete buttons (chỉ cho custom categories)
- [x] T142 [US8] Add modal/sheet để show CategoryForm khi create/edit
- [x] T143 [US8] Add confirmation dialog trước khi delete category
- [x] T144 [US8] Handle error 409: show message "Category còn giao dịch, không thể xóa"
- [x] T145 [US8] Update CategorySelector: refresh sau khi create custom category

**Checkpoint**: ✅ Custom categories hoàn chỉnh. Power users có thể personalize app.

---

## Phase 11: User Story 9 - Xuất Dữ Liệu CSV (Priority: P3)

**Goal**: Export transactions to CSV file

**Independent Test**: Apply filter, bấm Export CSV, kiểm tra file download với đúng filtered data.

### Backend Implementation - US9

- [x] T146 [US9] Implement ReportsService.exportCsv() trong backend/src/reports/reports.service.ts
- [x] T147 [US9] Implement GET /reports/export-csv endpoint với query params matching /transactions
- [x] T148 [US9] Format CSV với UTF-8 BOM encoding cho Excel compatibility
- [x] T149 [US9] Add proper CSV escaping cho fields có comma và newline
- [x] T150 [US9] Set response headers: Content-Type: text/csv, Content-Disposition: attachment

### Frontend Implementation - US9

- [x] T151 [P] [US9] Add "Export CSV" button trong Transaction List page và Settings
- [x] T152 [US9] Implement useExportCsv hook với download file logic
- [x] T153 [US9] Show loading spinner trong button khi exporting
- [x] T154 [US9] Handle empty state: show toast "Không có dữ liệu để xuất"
- [x] T155 [US9] Add toast "Đã xuất {count} giao dịch" sau export thành công

**Checkpoint**: ✅ Export functionality complete. Users có thể backup data offline.

---

## Phase 12: Authentication & Navigation (Xuyên suốt tất cả user stories)

**Purpose**: Setup authentication flow và navigation structure

- [x] T156 [P] Create Login page trong frontend/src/app/(auth)/login/page.tsx với Google OAuth button
- [x] T157 [P] Implement GoogleSignInButton component sử dụng @react-oauth/google
- [x] T158 Implement useAuth hook trong frontend/src/hooks/use-auth.ts với login, logout, refresh
- [x] T159 Setup authentication layout trong frontend/src/app/(auth)/layout.tsx
- [x] T160 Setup app layout với navigation trong frontend/src/app/(app)/layout.tsx
- [x] T161 [P] Create BottomNavigation component trong frontend/src/components/layout/bottom-nav.tsx
- [x] T162 [P] Create TopNavigation component với user avatar và logout
- [x] T163 Implement route protection: redirect to /login nếu chưa auth
- [x] T164 Implement auto token refresh khi access token sắp hết hạn
- [x] T165 Add loading state cho auth check (prevent flash of login page)

---

## Phase 13: Polish & Cross-Cutting Concerns

**Purpose**: UI/UX polish, performance optimization, error handling

### Error Handling & Loading States

- [x] T166 [P] Create global ErrorBoundary component trong frontend/src/components/error-boundary.tsx
- [x] T167 [P] Create NotFound page trong frontend/src/app/not-found.tsx
- [x] T168 [P] Add Skeleton components cho Dashboard, Transaction List, Reports
- [ ] T169 Add error states cho failed queries với retry button
- [ ] T170 Add offline detection và show banner "Mất kết nối internet"
- [ ] T171 Implement offline-first với TanStack Query persistence plugin

### Performance Optimization

- [ ] T172 [P] Add dynamic imports cho Reports page (charts heavy)
- [ ] T173 [P] Add dynamic imports cho Category Management page
- [ ] T174 Optimize images với next/image component
- [ ] T175 Add bundle analyzer và optimize bundle size <500KB
- [ ] T176 Implement service worker cho PWA (optional)
- [ ] T177 Add prefetching cho frequently accessed pages

### Accessibility & Responsive Design

- [ ] T178 [P] Audit contrast ratios, ensure ≥4.5:1 cho all text
- [ ] T179 [P] Audit touch targets, ensure ≥44px cho all interactive elements
- [ ] T180 [P] Add aria-labels cho icon buttons và form inputs
- [ ] T181 Test keyboard navigation cho all forms
- [ ] T182 Test với screen reader (VoiceOver/NVDA)
- [ ] T183 Test responsive design trên 375px, 768px, 1024px viewports
- [ ] T184 Test trên iOS Safari và Android Chrome

### Animations & Microinteractions

- [ ] T185 [P] Add Framer Motion cho page transitions
- [ ] T186 [P] Add swipe-to-delete gesture cho transaction items
- [ ] T187 [P] Add pull-to-refresh cho Dashboard và Transaction List
- [ ] T188 Add smooth animations cho modals/sheets (<300ms)
- [ ] T189 Add haptic feedback cho mobile interactions (optional)

### Settings Page

- [x] T190 [P] Create Settings page trong frontend/src/app/(app)/settings/page.tsx
- [x] T191 [P] Add currency selector (VND, USD) trong Settings
- [ ] T192 Implement update user preferences với PATCH /users/me endpoint
- [x] T193 Add logout button trong Settings
- [x] T194 Add link to Category Management từ Settings
- [x] T195 Add app version và about information

---

## Implementation Strategy

### MVP Scope (Phases 1-5, ~4 weeks)

Focus: US1 (Thêm giao dịch), US2 (Dashboard), US4 (Categories) - Core functionality

**Definition of Done**:

- Users có thể login với Google
- Users có thể thêm transactions với categories
- Dashboard hiển thị balance và recent transactions
- Mobile-responsive
- Basic error handling

### Phase 2 Scope (Phases 6-8, ~2 weeks)

Add: US3 (Edit/Delete), US5 (Filters), US6 (Search)

### Phase 3 Scope (Phases 9-11, ~2 weeks)

Add: US7 (Charts), US8 (Custom categories), US9 (Export CSV)

### Final Polish (Phase 12-13, ~1 week)

Authentication flow, navigation, performance, accessibility, animations

---

## Dependencies Graph

```
Phase 1 (Setup)
    ↓
Phase 2 (Foundation) ← PHẢI complete trước tất cả US
    ↓
    ├─→ Phase 3 (US1: Thêm giao dịch) ← MVP Critical
    ├─→ Phase 4 (US2: Dashboard) ← Depends on US1 có data
    ├─→ Phase 5 (US4: Categories) ← Parallel với US1/US2
    ↓
    ├─→ Phase 6 (US3: Edit/Delete) ← Depends on US1
    ├─→ Phase 7 (US5: Filters) ← Depends on US1
    ├─→ Phase 8 (US6: Search) ← Depends on US1
    ↓
    ├─→ Phase 9 (US7: Charts) ← Depends on US1 có data
    ├─→ Phase 10 (US8: Custom categories) ← Depends on US4
    ├─→ Phase 11 (US9: Export CSV) ← Depends on US1
    ↓
Phase 12 (Auth & Nav) ← Xuyên suốt tất cả phases
Phase 13 (Polish) ← Sau khi tất cả features complete
```

---

## Parallel Execution Opportunities

**Can run in parallel** (different team members hoặc separate work sessions):

**Backend + Frontend**:

- T002 (Setup NestJS) + T003 (Setup Next.js)
- T012-T018 (Backend auth setup) + T021-T026 (Frontend foundation)
- T027-T032 (Backend US1) + T033-T042 (Frontend US1)
- T043-T047 (Backend US2) + T048-T058 (Frontend US2)

**Independent Components**:

- T009 (shadcn/ui setup) + T004 (docker-compose) + T006 (.env files)
- T033-T035 (Form components) có thể develop parallel
- T048-T051 (Dashboard components) có thể develop parallel
- T116-T118 (Chart components) có thể develop parallel

**Backend Modules**:

- Auth, Transactions, Categories, Reports modules có thể develop parallel sau foundation

---

## Task Count Summary

- **Phase 1 (Setup)**: 10 tasks
- **Phase 2 (Foundation)**: 16 tasks
- **Phase 3 (US1)**: 16 tasks
- **Phase 4 (US2)**: 16 tasks
- **Phase 5 (US4)**: 10 tasks
- **Phase 6 (US3)**: 16 tasks
- **Phase 7 (US5)**: 16 tasks
- **Phase 8 (US6)**: 8 tasks
- **Phase 9 (US7)**: 18 tasks
- **Phase 10 (US8)**: 20 tasks
- **Phase 11 (US9)**: 10 tasks
- **Phase 12 (Auth & Nav)**: 10 tasks
- **Phase 13 (Polish)**: 30 tasks

**Total**: 195 tasks

**Estimated Timeline**:

- MVP (Phases 1-5): 4 weeks
- Phase 2 features: 2 weeks
- Phase 3 features: 2 weeks
- Polish: 1 week
- **Total**: ~9 weeks

**Parallelization**: Với 2 developers, có thể reduce xuống ~6-7 weeks.

---

## Checklist Format Validation

✅ All tasks follow format: `- [ ] [ID] [P?] [Story?] Description with path`
✅ Tasks organized by user story for independent implementation
✅ Each phase has clear goal và checkpoint
✅ Dependencies documented
✅ Parallel opportunities identified

**Status**: ✅ **READY FOR IMPLEMENTATION**
