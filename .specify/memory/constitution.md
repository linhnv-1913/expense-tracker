<!--
Sync Impact Report - Constitution v1.0.0
========================================

Version Change: Template → 1.0.0
Rationale: Initial constitution ratification for Expense Tracker project

Modified Principles:
- PRINCIPLE_1: Code Quality First - Established clean code standards
- PRINCIPLE_2: User Experience Excellence - Defined UX/UI consistency requirements
- PRINCIPLE_3: Vietnamese-First Documentation - Set language standards for artifacts
- PRINCIPLE_4: Mobile-First Approach - Defined responsive design principles
- PRINCIPLE_5: Data Integrity & Security - Established data handling standards

Added Sections:
- Core Principles (5 principles)
- Technical Standards (UI/UX, code quality, performance)
- Development Workflow (review, quality gates)
- Governance (amendment process, compliance)

Templates Requiring Updates:
✅ spec-template.md - Verified Vietnamese language guidance present
✅ plan-template.md - Verified technical context alignment
✅ tasks-template.md - Verified quality and UX task categorization compatible

Follow-up TODOs: None
-->

# Expense Tracker Constitution

## Core Principles

### I. Code Quality First (KHÔNG THƯƠNG LƯỢNG)

**Yêu cầu bắt buộc:**

- Mọi đoạn code PHẢI tuân thủ clean code principles: có tên biến rõ ràng, hàm ngắn gọn (<30 dòng), tách biệt trách nhiệm (Single Responsibility)
- PHẢI áp dụng error handling đầy đủ: try-catch cho các async operations, validation cho user input, fallback cho network failures
- Code duplication > 3 dòng PHẢI được refactor thành function/component tái sử dụng
- Mọi function phức tạp (>10 dòng logic) PHẢI có comment giải thích mục đích và flow xử lý

**Lý do:** Code chất lượng cao giảm bugs, dễ maintain và scale. Trong ứng dụng tài chính cá nhân, một lỗi nhỏ có thể dẫn đến mất dữ liệu quan trọng hoặc tính toán sai số dư.

### II. User Experience Excellence

**Yêu cầu bắt buộc:**

- Mọi màn hình PHẢI responsive và consistent: spacing 8px grid, color scheme thống nhất, typography hierarchy rõ ràng
- Loading states PHẢI được implement cho mọi async operation (skeleton screens, spinners, disabled states)
- User feedback PHẢI immediate: animations <300ms, success/error notifications rõ ràng, haptic feedback cho mobile
- Accessibility PHẢI được đảm bảo: contrast ratio tối thiểu 4.5:1, touch targets ≥44px, screen reader support
- Form validation PHẢI real-time và informative: hiển thị lỗi ngay khi blur, message cụ thể (không dùng "Invalid input")

**Lý do:** UX tốt tạo trust và engagement cao. Người dùng quản lý tài chính cần giao diện trực quan, nhanh và đáng tin cậy để sử dụng hàng ngày.

### III. Vietnamese-First Documentation

**Yêu cầu bắt buộc:**

- Tất cả nội dung trong spec.md, plan.md, tasks.md, research.md PHẢI viết bằng tiếng Việt
- Các thuật ngữ technical (components, APIs, frameworks) GIỮ NGUYÊN tiếng Anh
- Tên màn hình (Dashboard, Transaction List, Reports) GIỮ NGUYÊN tiếng Anh
- User-facing text (UI labels, messages, notifications) PHẢI tiếng Việt
- Code comments cho business logic PHẢI tiếng Việt, technical comments có thể tiếng Anh

**Lý do:** Đảm bảo team Việt Nam hiểu rõ requirements và context, giảm miscommunication. Người dùng cuối cùng là người Việt nên UI phải bản địa hóa hoàn toàn.

### IV. Mobile-First Approach

**Yêu cầu bắt buộc:**

- Design PHẢI bắt đầu từ mobile viewport (375px), sau đó scale up cho tablet/desktop
- Touch interactions PHẢI được ưu tiên: swipe actions, bottom sheets, floating action buttons
- Performance PHẢI tối ưu cho mobile: bundle size <500KB, initial load <3s on 4G, 60fps animations
- Offline-first architecture: local storage sync, optimistic updates, background sync khi có network
- Native mobile patterns: pull-to-refresh, infinite scroll, tab bars navigation

**Lý do:** Người dùng chủ yếu quản lý chi tiêu trên điện thoại. Mobile-first đảm bảo trải nghiệm tốt nhất trên thiết bị được sử dụng nhiều nhất.

### V. Data Integrity & Security

**Yêu cầu bắt buộc:**

- Mọi transaction PHẢI có validation: số tiền > 0, danh mục hợp lệ, ngày không được tương lai (trừ lên lịch)
- Data consistency PHẢI được đảm bảo: tổng số dư = tổng thu - tổng chi, transaction không thể orphan categories
- Authentication PHẢI secure: OAuth 2.0 (Google Sign-In), JWT token với expiry, refresh token rotation
- Sensitive data PHẢI được encrypt: số tiền, số dư, user profile tại rest và in transit
- Backup & recovery: automatic daily backups, export to CSV/JSON, import validation

**Lý do:** Dữ liệu tài chính là sensitive và critical. Mất hoặc sai lệch dữ liệu không thể chấp nhận được. Security breach có thể gây thiệt hại lớn về privacy.

## Technical Standards

### UI/UX Standards

**Bắt buộc thực hiện:**

- Design System: sử dụng component library thống nhất (Material Design 3 cho mobile hoặc tương đương)
- Color Palette: Primary (brand), Secondary (accents), Success (green cho income), Error (red cho expense), Neutral (grays)
- Typography Scale: Display/Headline/Title/Body/Label với sizes và weights rõ ràng
- Spacing System: 4px base unit, áp dụng 8px/16px/24px/32px/48px cho layout
- Animation Standards: easing curves (ease-out cho enter, ease-in cho exit), duration 200-300ms

**Performance benchmarks:**

- First Contentful Paint < 1.5s
- Time to Interactive < 3s
- Largest Contentful Paint < 2.5s
- Cumulative Layout Shift < 0.1

### Code Quality Standards

**Bắt buộc thực hiện:**

- Linting: ESLint/TSLint với rules strict, không cho phép warnings trong production build
- Formatting: Prettier với config consistent (2 spaces, single quotes, trailing commas)
- Type Safety: TypeScript strict mode, không dùng `any` trừ khi có comment giải thích
- Testing: Unit tests cho business logic, integration tests cho user flows, E2E tests cho critical paths
- Code Coverage: minimum 70% cho business logic, 100% cho data calculations

## Development Workflow

### Quality Gates

**Pre-commit:**

- Linting passes
- Formatting passes
- Type checking passes
- Unit tests pass

**Pre-merge:**

- All tests pass (unit + integration + E2E)
- Code review approved by at least 1 team member
- No critical/high security vulnerabilities
- Performance benchmarks met
- Accessibility audit passed

### Review Process

**Code Review Checklist:**

1. ✅ Tuân thủ Core Principles (cả 5 nguyên tắc)
2. ✅ UI/UX consistent với design system
3. ✅ Error handling đầy đủ
4. ✅ Performance không regression
5. ✅ Tests coverage đủ và meaningful
6. ✅ Documentation/comments rõ ràng (Vietnamese cho business logic)
7. ✅ No code smells (duplications, god functions, magic numbers)

## Governance

**Amendment Process:**

1. Đề xuất thay đổi phải có context và rationale rõ ràng
2. Discuss với team, vote nếu cần (>50% đồng ý)
3. Document trong Sync Impact Report
4. Update Constitution với version bump (semantic versioning)
5. Propagate changes to affected templates và documents
6. Communicate to all team members

**Compliance:**

- Tất cả PRs PHẢI verify compliance với Constitution
- Violations phải được justify hoặc fix trước khi merge
- Monthly constitution review để đảm bảo still relevant và practical
- Complexity/exceptions phải được document trong plan.md Complexity Tracking section

**Versioning Policy:**

- MAJOR: Breaking changes to principles (e.g., remove principle, change fundamental approach)
- MINOR: Add new principle, expand existing principle significantly
- PATCH: Clarifications, wording improvements, minor updates

**Version**: 1.0.0 | **Ratified**: 2025-12-19 | **Last Amended**: 2025-12-19
