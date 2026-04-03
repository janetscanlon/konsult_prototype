<!--
Sync Impact Report:
- Version change: undefined -> 1.0.0
- Modified principles: placeholder-based template -> static web app principles
- Added sections: yes (Technology Boundaries, Development Workflow)
- Removed sections: none (placeholder sections replaced)
- Templates requiring updates:
  - .specify/templates/plan-template.md ✅ reviewed (no conflicting references)
  - .specify/templates/spec-template.md ✅ reviewed (no conflicting references)
  - .specify/templates/tasks-template.md ✅ reviewed (no conflicting references)
  - .specify/templates/constitution-template.md ⚠ pending (source template remains unchanged)
  - .github/agents/speckit.constitution.agent.md ✅ no broken placeholders
- Deferred TODOs: none
-->

# Konsult Prototype Constitution

## Core Principles

### I. Static-First Deliverable

- The app MUST be a static web artifact (HTML/CSS/JS and static assets). No server-side rendering or runtime backend dependencies are allowed in production.
- Build output MUST be hostable on CDN-enabled platforms such as GitHub Pages, Netlify, or Vercel static hosting.
- Rationale: static delivery minimizes operations cost and keeps the scope aligned with a prototype static web app.

### II. Minimal Dependency Footprint

- Dependencies MUST be explicit, version-pinned, and limited to what is required to generate static output.
- No runtime dependency for the consumer environment except standard browser APIs.
- Rationale: small dependency sets reduce security risk, maintenance burden, and bundle size.

### III. Accessibility & Security Baseline

- The UI MUST align with basic WCAG 2.1 AA standards for text contrast and keyboard navigation where applicable.
- Use secure headers and safe asset URLs in deployment config (CSP, X-Content-Type-Options, etc.) when platform supports them.
- Rationale: even prototypes should avoid avoidable accessibility and security anti-patterns.

### IV. Repeatable Build & Test

- Build MUST be reproducible from source with a single command (e.g., `npm run build` or `yarn build`).
- Automated tests MUST include at least one smoke test for static build artifact presence and one lint pass.
- Rationale: enforce quality gate before deployment.

### V. Clear Documentation & Compliance

- Repo MUST include README with setup, build, and deploy instructions.
- Include licenses for code and third-party assets, and detail any health check requirements at least in a `CONTRIBUTING.md` or equivalent.
- Rationale: clarity accelerates onboarding and reduces governance gaps.

## Technology Boundaries

- Approved stack: modern HTML, CSS, JavaScript/TypeScript, plus optional static site tools (e.g., Vite, Eleventy).
- Disallowed: server-side frameworks (Next.js SSR, Django, Rails), backend databases, or long-running cloud functions as part of core app runtime.

## Development Workflow

- PRs MUST include a brief checklist confirming compliance with the constitution principles.
- Merge to main requires passing CI for build/test steps, and manual review of any new dependency or security-relevant change.
- Post-merge, a deployment verification script or URL smoke check is recommended.

## Governance

- This constitution governs decisions for the `konsult_prototype` static web app.
- Changes require a PR describing the amendment, sign-off by at least one maintainer, and a note in repository changelog or release notes.
- Versioning follows semantic versioning for governance edits:
  - MAJOR: broad shifts in principle scope or removals.
  - MINOR: added principles or new mandatory sections.
  - PATCH: wording clarifications or non-semantic edits.
- Compliance reviews should occur at least with every release cycle and whenever at least one core principle is updated.

**Version**: 1.0.0 | **Ratified**: 2026-04-03 | **Last Amended**: 2026-04-03
