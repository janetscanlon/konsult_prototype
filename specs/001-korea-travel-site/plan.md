## Technical Context

- **Language & Version**: JavaScript (ES6+), Node.js 18+ required for Next.js compatibility
- **Framework & Libraries**:
  - Next.js 14+ with static export (`next export`) for static site generation
  - Tailwind CSS 3+ for utility-first responsive styling
  - Framer Motion 11+ for scroll-triggered animations
- **Testing & Quality**:
  - Smoke tests using Jest to verify build artifacts exist
  - ESLint for code linting and consistency
  - Manual testing for responsiveness and functionality
- **Dependencies**: Minimal and explicit - Next.js, Tailwind CSS, Framer Motion, Jest, ESLint (all version-pinned)
- **Target Platform**: Modern web browsers (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+), static hosting platforms (GitHub Pages, Netlify, Vercel)
- **Build & Deployment**: `npm run build` generates static files in `out/` directory, deployable to any CDN-enabled static host
- **Data Handling**: Mocked data embedded in JSON files, no databases or external APIs
- **Performance**: Static delivery ensures fast load times, animations optimized for 60fps

## Constitution Check

Evaluating against project constitution principles:

- **I. Static-First Deliverable**: ✅ PASSED - Next.js static export ensures pure static artifacts hostable on CDNs
- **II. Minimal Dependency Footprint**: ✅ PASSED - Dependencies limited to build-time tools, no runtime consumer dependencies
- **III. Accessibility & Security Baseline**: ✅ PASSED - Responsive design supports WCAG 2.1 AA, static delivery with secure headers
- **IV. Repeatable Build & Test**: ✅ PASSED - Single `npm run build` command, automated smoke tests included
- **V. Clear Documentation & Compliance**: ✅ PASSED - Quickstart guide, README planned, health checks via tests

**Gate Evaluation**: All gates PASSED. No violations detected. Plan maintains constitutional compliance.

## Plan: Korea Travel Consulting Website

Build a responsive static website using Next.js with static export, featuring scroll-triggered animations on the landing page, subscription tiers display, and FAQ section. All data is mocked and embedded, ensuring compliance with static-first constitution principles, minimal dependencies, and reproducible builds for CDN hosting.

**Steps**

1. Initialize Next.js project with static export configuration and Tailwind CSS for responsive styling (_parallel with step 2_).
2. Set up project structure: pages (index, subscription, faq), components (Header, Footer, Section), data (mocked JSON files), and public assets (_depends on 1_).
3. Implement landing page with scroll-triggered animations using Framer Motion, including sections for services, tourist sites, travel basics, and visa assistance (_depends on 2_).
4. Build subscription page displaying three tiers (Free, Premium, Enterprise) with features and email contact prompts (_parallel with 3_).
5. Create FAQ page with expandable questions on visa requirements, transportation, culture, emergencies, and bookings (_parallel with 4_).
6. Integrate mocked data across pages and ensure responsive design for mobile/desktop (_depends on 3-5_).
7. Add smoke tests for build artifacts and linting, plus README with setup/build/deploy instructions (_depends on 6_).

**Relevant files**

- specs/001-korea-travel-site/spec.md — Reference for user stories, requirements, and acceptance criteria
- .specify/memory/constitution.md — Ensure compliance with static-first, minimal deps, accessibility, and build reproducibility principles

**Verification**

1. Run `npm run build` to generate static artifacts in `out/` directory.
2. Load built pages locally and verify scroll animations trigger, content displays, and responsiveness on mobile/desktop.
3. Execute smoke tests to confirm build outputs exist and pages load without errors.
4. Manual review against spec: check landing sections, subscription tiers, FAQ questions, and no auth/login elements.

**Decisions**

- Next.js with `next export` for static generation, aligning with constitution's static-first requirement.
- Tailwind CSS for utility-first styling to ensure responsive design without heavy dependencies.
- Framer Motion for scroll-triggered animations, keeping it lightweight and performant.
- Mocked data in JSON files embedded in code, no external APIs or databases.
- Excluded: Server-side rendering, authentication, real-time data, backend integration.

**Further Considerations**

1. Animation library choice: Framer Motion recommended for modern feel; alternative AOS if lighter weight needed.
