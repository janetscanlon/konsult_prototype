# Tasks: Korea Travel Consulting Website

**Input**: Design documents from `/specs/001-korea-travel-site/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are OPTIONAL - none requested in specification, so no test tasks included.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `pages/`, `components/`, `data/`, `public/` at repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Initialize Next.js project with static export configuration in package.json
- [x] T002 Install and configure Tailwind CSS for responsive styling
- [x] T003 Set up project structure: pages/, components/, data/, public/ directories

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Mock data creation that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Create mocked data files for destinations, services, travel basics, visa assistance, subscription tiers, FAQ items in data/

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - View Landing Page Information (Priority: P1) 🎯 MVP

**Goal**: Deliver engaging landing page with scroll-triggered animations and all informational sections

**Independent Test**: Load landing page, verify all sections display with content and scroll animations work

### Implementation for User Story 1

- [x] T005 [P] [US1] Create Header component in components/Header.js
- [x] T006 [P] [US1] Create Footer component in components/Footer.js
- [x] T007 [US1] Create landing page structure in pages/index.js with section placeholders
- [x] T008 [US1] Implement scroll-triggered animations with Framer Motion in pages/index.js
- [x] T009 [US1] Add services section content in pages/index.js
- [x] T010 [US1] Add destinations section with images in pages/index.js
- [x] T011 [US1] Add travel basics section in pages/index.js
- [x] T012 [US1] Add visa assistance section in pages/index.js

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Explore Subscription Tiers (Priority: P2)

**Goal**: Display subscription tiers with features and email contact prompts

**Independent Test**: Navigate to subscription page, verify three tiers display with features and contact information

### Implementation for User Story 2

- [x] T013 [US2] Create subscription page in pages/subscription.js
- [x] T014 [US2] Display three tiers with features in pages/subscription.js
- [x] T015 [US2] Add email contact prompts in pages/subscription.js

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Access FAQ Information (Priority: P3)

**Goal**: Provide expandable FAQ with common questions and answers

**Independent Test**: Load FAQ page, verify questions are expandable and answers display

### Implementation for User Story 3

- [x] T016 [US3] Create FAQ page in pages/faq.js
- [x] T017 [US3] Add expandable questions and answers in pages/faq.js

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Integration, testing, and documentation

- [x] T018 Integrate mocked data across all pages
- [x] T019 Ensure responsive design for mobile/desktop across all pages
- [x] T020 Add smoke tests for build artifacts
- [x] T021 Create README with setup/build/deploy instructions

---

## Dependencies

**Story Completion Order**: US1 → US2 → US3 (each story builds on the previous for navigation and shared components)

**Task Dependencies**:

- Setup phase (T001-T003) must complete before foundational (T004)
- Foundational (T004) must complete before any user story tasks
- Within US1: Header/Footer components (T005-T006) can be parallel, then page structure (T007), then animations (T008), then content sections (T009-T012) sequentially
- US2 depends on US1 completion for shared components
- US3 depends on US1 completion for shared components
- Polish tasks (T018-T021) depend on all user stories complete

## Parallel Execution Examples

**Per Story**:

- **US1**: Header/Footer components (T005-T006) can run in parallel
- **US2**: All tasks sequential within story
- **US3**: All tasks sequential within story

**Across Stories**: Stories can be developed in parallel once foundational data is ready, but integration testing requires sequential completion

## Implementation Strategy

**MVP Scope**: User Story 1 (landing page) - delivers immediate value with full informational content

**Incremental Delivery**: Each user story is a complete, independently testable increment that can be demonstrated to stakeholders

**Quality Gates**: All tasks must pass linting, build successfully, and meet acceptance criteria before phase completion
