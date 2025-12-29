# Research: Expense Tracker App

**Feature**: Expense Tracker App
**Date**: 2025-12-19
**Purpose**: Nghiên cứu và đưa ra quyết định về technology stack, architecture patterns, và best practices cho ứng dụng

## Executive Summary

Dự án sử dụng **NestJS + Prisma** cho backend và **Next.js 14+ với App Router** cho frontend. Stack này được chọn vì:

- Type safety end-to-end với TypeScript
- NestJS cung cấp architecture vững chắc, scalable với dependency injection
- Prisma ORM type-safe, developer-friendly với migration system tốt
- Next.js 14 App Router cung cấp SSR/SSG, React Server Components, optimal performance
- Ecosystem mạnh mẽ, community lớn, documentation đầy đủ

## Technology Decisions

### 1. Backend Framework: NestJS

**Decision**: Sử dụng NestJS 10+ cho backend API

**Rationale**:

- **Architecture**: Theo Angular pattern với modules, services, controllers - dễ organize code
- **Type Safety**: Full TypeScript support, decorators giúp code clean và maintainable
- **DI Container**: Built-in dependency injection giúp testing và loose coupling
- **Ecosystem**: Tích hợp sẵn với Passport.js (auth), class-validator, Prisma, TypeORM
- **Scalability**: Module architecture dễ scale, microservices ready
- **Documentation**: Docs xuất sắc với examples đầy đủ

**Alternatives Considered**:

- **Express.js**: Quá bare-bones, cần setup nhiều, thiếu structure
- **Fastify**: Performance tốt hơn nhưng ecosystem nhỏ hơn NestJS
- **Hono**: Mới, lightweight nhưng thiếu DI và architecture patterns

**Implementation Notes**:

- Sử dụng NestJS CLI để generate modules/controllers/services
- Setup global validation pipe với class-validator
- Implement global exception filter cho error handling consistent
- Sử dụng Guards cho authentication/authorization

### 2. ORM: Prisma

**Decision**: Sử dụng Prisma 5+ làm ORM

**Rationale**:

- **Type Safety**: Auto-generate TypeScript types từ schema, zero runtime overhead
- **Developer Experience**: Prisma schema rõ ràng, dễ đọc hơn decorators (TypeORM)
- **Migrations**: Migration system robust, auto-generate từ schema changes
- **Query Performance**: Prisma Client tối ưu queries, support relation loading hiệu quả
- **Prisma Studio**: GUI tool để xem và edit data trong development

**Alternatives Considered**:

- **TypeORM**: Decorator-based, nhiều boilerplate, migrations phức tạp hơn
- **Sequelize**: Older API, không type-safe tốt bằng Prisma
- **MikroORM**: Tương tự TypeORM nhưng community nhỏ hơn

**Implementation Notes**:

```prisma
// Example schema structure
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String
  currency  String   @default("VND")
  transactions Transaction[]
  categories   Category[]
  createdAt DateTime @default(now())
}

model Transaction {
  id        String   @id @default(cuid())
  type      TransactionType
  amount    Decimal  @db.Decimal(15, 2)
  date      DateTime
  note      String?
  userId    String
  categoryId String
  user      User     @relation(fields: [userId], references: [id])
  category  Category @relation(fields: [categoryId], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([userId, date])
  @@index([categoryId])
}
```

### 3. Frontend Framework: Next.js 14 App Router

**Decision**: Sử dụng Next.js 14+ với App Router

**Rationale**:

- **React Server Components**: Reduce bundle size, server-side data fetching
- **App Router**: File-based routing với layouts, nested routes, loading states built-in
- **Performance**: Automatic code splitting, image optimization, font optimization
- **SEO**: Server-side rendering mặc định, metadata API
- **Developer Experience**: Fast Refresh, TypeScript support, zero config

**Alternatives Considered**:

- **Vite + React**: Faster dev server nhưng thiếu SSR, cần setup routing/SSR manually
- **Remix**: Tốt nhưng learning curve cao hơn, ecosystem nhỏ hơn Next.js
- **Create React App**: Deprecated, không recommended cho projects mới

**Implementation Notes**:

- Sử dụng App Router (không Pages Router)
- Server Components mặc định, Client Components khi cần interactivity
- Route groups cho auth và app sections: `(auth)/login`, `(app)/dashboard`
- Loading.tsx và error.tsx cho loading/error states
- Metadata API cho SEO optimization

### 4. State Management: TanStack Query + Zustand

**Decision**: TanStack Query cho server state, Zustand cho client state

**Rationale**:

- **TanStack Query**:
  - Best-in-class cho data fetching, caching, synchronization
  - Auto refetch, retry, optimistic updates built-in
  - Devtools cho debugging
  - TypeScript inference xuất sắc
- **Zustand**:
  - Minimal boilerplate so với Redux
  - Hook-based API simple
  - Cho UI state (theme, sidebar open/close, filters)

**Alternatives Considered**:

- **Redux Toolkit**: Quá heavy cho project này, nhiều boilerplate
- **Jotai/Recoil**: Atomic state management, overkill cho simple client state
- **Context API**: Không có optimization, re-render issues

**Implementation Notes**:

```typescript
// TanStack Query hook example
export function useTransactions(filters: TransactionFilters) {
  return useQuery({
    queryKey: ["transactions", filters],
    queryFn: () => api.getTransactions(filters),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

// Zustand store example
export const useUIStore = create<UIStore>((set) => ({
  sidebarOpen: false,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}));
```

### 5. UI Components: shadcn/ui + Tailwind CSS

**Decision**: shadcn/ui component library với Tailwind CSS

**Rationale**:

- **shadcn/ui**: Copy-paste components vào project, full control, không dependencies bloat
- **Customization**: Full control over components, customize easily
- **Accessibility**: Built-in accessibility với Radix UI primitives
- **Tailwind CSS**: Utility-first, mobile-first, consistent spacing, purge unused CSS
- **Design System**: Easy maintain consistent design với Tailwind config

**Alternatives Considered**:

- **Material-UI**: Heavy bundle, khó customize, không mobile-first
- **Ant Design**: Asian design aesthetic nhưng bundle size lớn
- **Chakra UI**: Good nhưng runtime CSS-in-JS có performance overhead

**Implementation Notes**:

- Install shadcn/ui via CLI: `npx shadcn-ui@latest init`
- Customize theme trong `tailwind.config.ts`
- Sử dụng 8px spacing scale: `space-2, space-4, space-8...`
- Dark mode support với `next-themes`

### 6. Form Management: React Hook Form + Zod

**Decision**: React Hook Form với Zod schema validation

**Rationale**:

- **React Hook Form**:
  - Minimal re-renders, performance tốt nhất
  - Uncontrolled inputs mặc định (faster)
  - Built-in validation, error handling
- **Zod**:
  - TypeScript-first schema validation
  - Infer types từ schema
  - Tích hợp perfect với React Hook Form
  - Reusable schemas cho frontend và backend

**Alternatives Considered**:

- **Formik**: Older, nhiều re-renders hơn
- **Yup**: Validation ok nhưng không type-safe bằng Zod

**Implementation Notes**:

```typescript
// Zod schema example
const transactionSchema = z.object({
  type: z.enum(["INCOME", "EXPENSE"]),
  amount: z.number().positive("Số tiền phải lớn hơn 0"),
  categoryId: z.string().min(1, "Vui lòng chọn danh mục"),
  date: z.date().max(new Date(), "Không thể chọn ngày tương lai"),
  note: z.string().optional(),
});

// React Hook Form usage
const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm({
  resolver: zodResolver(transactionSchema),
});
```

### 7. Charts: Recharts

**Decision**: Sử dụng Recharts cho Pie Chart và Bar Chart

**Rationale**:

- **React Native**: Declarative API, compose charts với React components
- **Responsive**: Built-in responsive container
- **Customization**: Highly customizable, nhiều chart types
- **TypeScript**: Good TypeScript support
- **Bundle Size**: Reasonable size (~100KB gzipped)

**Alternatives Considered**:

- **Chart.js + react-chartjs-2**: Imperative API, khó customize trong React
- **Victory**: Bundle size lớn hơn (~200KB)
- **Visx (Airbnb)**: Low-level, cần build charts từ primitives - overkill

**Implementation Notes**:

- Dynamic import charts để reduce initial bundle: `const PieChart = dynamic(() => import('./pie-chart'))`
- Customize colors theo categories
- Tooltip interactive với chi tiết số tiền và %

### 8. Authentication: Google OAuth 2.0 + JWT

**Decision**: Google OAuth 2.0 với Passport.js, JWT tokens cho session

**Rationale**:

- **Google OAuth**: User không cần nhớ password, trusted provider
- **Passport.js**: De facto standard cho Node.js authentication
- **JWT**: Stateless, scalable, không cần session store
- **HTTP-only Cookies**: Secure token storage, prevent XSS attacks

**Implementation Notes**:

- Access token: 15 phút expire, lưu trong HTTP-only cookie
- Refresh token: 7 ngày expire, lưu trong HTTP-only cookie
- Frontend check token validity, auto refresh khi sắp hết hạn
- Backend verify JWT trong Guard, attach user vào request

### 9. Offline-First Strategy: IndexedDB + TanStack Query Persistence

**Decision**: IndexedDB cho offline storage, TanStack Query persistence plugin

**Rationale**:

- **IndexedDB**: Browser storage lớn (>50MB), async API, structured data
- **TanStack Query Persistence**: Auto persist cache, sync khi online
- **Optimistic Updates**: Instant feedback, sync sau
- **Conflict Resolution**: Last-write-wins strategy

**Implementation Notes**:

```typescript
// TanStack Query persistence setup
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      cacheTime: 1000 * 60 * 60 * 24, // 24 hours
    },
  },
});

persistQueryClient({
  queryClient,
  persister: createIDBPersister(),
});
```

### 10. Database: PostgreSQL

**Decision**: PostgreSQL 15+ cho production, SQLite cho development

**Rationale**:

- **PostgreSQL**:
  - ACID compliant, reliable
  - JSON support cho flexible data
  - Full-text search capabilities
  - Widely supported hosting (Railway, Supabase, Heroku)
- **SQLite**:
  - Zero config cho development
  - Prisma support SQLite migrations

**Implementation Notes**:

- Sử dụng Prisma migrations để sync schema
- Connection pooling với PgBouncer nếu scale
- Index trên userId + date cho fast queries
- Backup strategy: daily snapshots

## Architecture Patterns

### Backend Architecture

**Pattern**: Layered Architecture với NestJS Modules

```
Controller (HTTP Layer)
    ↓
Service (Business Logic)
    ↓
Prisma Service (Data Access)
    ↓
Database
```

**Benefits**:

- Clear separation of concerns
- Easy testing (mock services)
- Scalable và maintainable

### Frontend Architecture

**Pattern**: Feature-based với Server/Client Components

```
app/
  (app)/
    dashboard/
      page.tsx (Server Component - fetch data)
      _components/
        dashboard-client.tsx (Client Component - interactivity)
        balance-card.tsx
```

**Benefits**:

- Server Components giảm bundle size
- Client Components chỉ khi cần interactivity
- Co-location: components gần page sử dụng nó

### API Design

**Pattern**: RESTful API với resource-based routes

```
POST   /auth/google          # Google OAuth login
GET    /auth/me              # Get current user

GET    /transactions         # List transactions (with filters)
POST   /transactions         # Create transaction
GET    /transactions/:id     # Get transaction by ID
PATCH  /transactions/:id     # Update transaction
DELETE /transactions/:id     # Delete transaction

GET    /categories           # List categories
POST   /categories           # Create custom category
PATCH  /categories/:id       # Update category
DELETE /categories/:id       # Delete category

GET    /reports/summary      # Dashboard summary
GET    /reports/pie-chart    # Pie chart data
GET    /reports/bar-chart    # Bar chart data
GET    /reports/export-csv   # Export CSV
```

### Error Handling

**Pattern**: Global exception filter + custom exceptions

```typescript
// Backend
throw new BadRequestException("Số tiền phải lớn hơn 0");
// → HTTP 400 với message tiếng Việt

// Frontend
<ErrorBoundary fallback={<ErrorPage />}>
  <App />
</ErrorBoundary>;
```

## Performance Optimizations

### Backend

- **Caching**: Redis cache cho dashboard summary (5 phút)
- **Database Indexing**: Index trên userId + date
- **Query Optimization**: Select only needed fields, use Prisma's `include` wisely
- **Pagination**: Cursor-based pagination cho transaction list

### Frontend

- **Code Splitting**: Dynamic imports cho Charts, Settings pages
- **Image Optimization**: next/image với lazy loading
- **Bundle Analysis**: Analyze bundle với `@next/bundle-analyzer`
- **Font Optimization**: next/font với preload
- **Caching**: TanStack Query cache với stale-while-revalidate

### Network

- **HTTP/2**: Push multiple resources
- **Compression**: Gzip/Brotli compression
- **CDN**: Deploy frontend lên Vercel Edge Network

## Security Considerations

### Backend

- **CORS**: Whitelist frontend domain only
- **Rate Limiting**: Throttle API requests (100 req/min per user)
- **SQL Injection**: Prisma parameterized queries (safe by default)
- **Helmet**: Security headers middleware
- **Input Validation**: class-validator cho tất cả DTOs

### Frontend

- **XSS Protection**: React escape by default, no dangerouslySetInnerHTML
- **CSRF Protection**: SameSite cookies
- **Secure Cookies**: HTTP-only, Secure flag trong production
- **Environment Variables**: Never expose secrets, use NEXT*PUBLIC* prefix cho public vars

## Testing Strategy

### Backend Testing

- **Unit Tests**: Services với mock Prisma client
- **Integration Tests**: Controllers với test database
- **E2E Tests**: Full API flows (optional Phase 2)

### Frontend Testing

- **Unit Tests**: Components với React Testing Library
- **Integration Tests**: User flows với Testing Library
- **E2E Tests**: Critical paths với Playwright

**Test Coverage Goal**: 70% cho business logic

## Deployment Strategy

### Development

- **Backend**: Local với `npm run start:dev` (hot reload)
- **Database**: Docker Compose với PostgreSQL
- **Frontend**: Local với `npm run dev`

### Staging/Production

- **Backend**: Deploy lên Railway/Render (Node.js hosting)
- **Database**: Railway PostgreSQL hoặc Supabase
- **Frontend**: Deploy lên Vercel (optimal Next.js hosting)
- **CI/CD**: GitHub Actions - test → build → deploy

## Open Questions (None)

Tất cả technical decisions đã clear. Ready cho Phase 1: Design.

## References

- [NestJS Documentation](https://docs.nestjs.com)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Next.js App Router](https://nextjs.org/docs/app)
- [TanStack Query](https://tanstack.com/query/latest)
- [shadcn/ui](https://ui.shadcn.com)
- [React Hook Form](https://react-hook-form.com)
- [Zod](https://zod.dev)
