# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: [e.g., Python 3.11, Swift 5.9, Rust 1.75 or NEEDS CLARIFICATION]
**Primary Dependencies**: [e.g., FastAPI, UIKit, LLVM or NEEDS CLARIFICATION]
**Storage**: [if applicable, e.g., PostgreSQL, CoreData, files or N/A]
**Testing**: [e.g., pytest, XCTest, cargo test or NEEDS CLARIFICATION]
**Target Platform**: [e.g., Linux server, iOS 15+, WASM or NEEDS CLARIFICATION]
**Project Type**: [single/web/mobile - determines source structure]
**Performance Goals**: [domain-specific, e.g., 1000 req/s, 10k lines/sec, 60 fps or NEEDS CLARIFICATION]
**Constraints**: [domain-specific, e.g., <200ms p95, <100MB memory, offline-capable or NEEDS CLARIFICATION]
**Scale/Scope**: [domain-specific, e.g., 10k users, 1M LOC, 50 screens or NEEDS CLARIFICATION]

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

**Principle I - Code Quality First:**

- [ ] Clean code standards defined (naming, function length <30 lines, SRP)
- [ ] Error handling strategy documented (try-catch, validation, fallbacks)
- [ ] Code reuse strategy established (no duplication >3 lines)
- [ ] Complex logic documentation plan (comments cho business logic bằng tiếng Việt)

**Principle II - User Experience Excellence:**

- [ ] Responsive design approach confirmed (8px grid, consistent spacing)
- [ ] Loading states strategy defined (skeleton screens, spinners)
- [ ] User feedback mechanisms planned (<300ms animations, notifications)
- [ ] Accessibility requirements documented (contrast 4.5:1, touch targets ≥44px)
- [ ] Form validation approach (real-time, informative messages)

**Principle III - Vietnamese-First Documentation:**

- [ ] Documentation language confirmed (spec/plan/tasks/research bằng tiếng Việt)
- [ ] Technical terms guidelines (component names, APIs giữ tiếng Anh)
- [ ] Screen names guidelines (giữ nguyên tiếng Anh)
- [ ] UI text localization plan (tất cả labels/messages tiếng Việt)

**Principle IV - Mobile-First Approach:**

- [ ] Mobile viewport prioritized (375px base design)
- [ ] Touch interactions planned (swipe, bottom sheets, FAB)
- [ ] Performance targets set (bundle <500KB, load <3s on 4G, 60fps)
- [ ] Offline-first architecture designed (local storage, optimistic updates)
- [ ] Mobile patterns confirmed (pull-to-refresh, infinite scroll, tab bars)

**Principle V - Data Integrity & Security:**

- [ ] Data validation rules defined (amount >0, valid categories, date constraints)
- [ ] Consistency checks documented (balance calculations, orphan prevention)
- [ ] Authentication approach confirmed (OAuth 2.0, JWT with expiry)
- [ ] Encryption strategy defined (sensitive data at rest và in transit)
- [ ] Backup & recovery plan (daily backups, export/import)

**Constitution Compliance Score**: [X/25 checks passed]

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
# [REMOVE IF UNUSED] Option 1: Single project (DEFAULT)
src/
├── models/
├── services/
├── cli/
└── lib/

tests/
├── contract/
├── integration/
└── unit/

# [REMOVE IF UNUSED] Option 2: Web application (when "frontend" + "backend" detected)
backend/
├── src/
│   ├── models/
│   ├── services/
│   └── api/
└── tests/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   └── services/
└── tests/

# [REMOVE IF UNUSED] Option 3: Mobile + API (when "iOS/Android" detected)
api/
└── [same as backend above]

ios/ or android/
└── [platform-specific structure: feature modules, UI flows, platform tests]
```

**Structure Decision**: [Document the selected structure and reference the real
directories captured above]

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation                  | Why Needed         | Simpler Alternative Rejected Because |
| -------------------------- | ------------------ | ------------------------------------ |
| [e.g., 4th project]        | [current need]     | [why 3 projects insufficient]        |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient]  |
