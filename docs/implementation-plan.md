# Portfolio V0.1 — Implementation Plan
Status: PROPOSED; STOP before coding until approved.

## Scope
Responsive single-page static portfolio with sections: navigation, hero, projects (3), services (2), about, contact, footer. Optional short engineering-process strip if time allows.

## Technical baseline
React + Vite + TypeScript + Tailwind CSS; no backend, CMS, database, auth, tracking scripts, or paid API. Use semantic HTML and accessible interactions. Prefer CSS gradient over large background assets. Vercel deployment only after explicit user approval.

## Project data
Centralize content in typed data objects. Support project status, technologies, summary, links, and image with alt text. Omit missing links rather than render placeholders as working controls.

## Implementation sequence
1. Inspect workspace and report whether empty/existing; never overwrite existing files blindly.
2. Review the three docs, list missing facts, and propose design + file tree.
3. STOP for human approval.
4. On approval, scaffold minimal app and design tokens.
5. Implement semantic responsive sections with actual copy.
6. Add real project images only if supplied or approved; otherwise elegant CSS placeholders.
7. Run lint, typecheck, build, and available tests.
8. Check 320px, 375px, 768px, 1280px; keyboard focus; reduced motion; external links; no horizontal overflow.
9. Present local preview instructions and evidence, then STOP before commit/push/deploy.

## Non-goals
Full case-study pages, blog, CMS, AI chat agent, animated workflow diagrams, booking integration, multilingual support, elaborate transitions, commercial pricing, testimonials.

## Acceptance criteria
- Content matches reviewed copy and is factually defensible.
- All CTAs navigate to valid anchors or verified links.
- No placeholder URLs presented as live.
- Mobile and desktop readable; accessible contrast and focus indicators.
- No hardcoded secrets, external tracking, or unnecessary dependencies.
- Production build passes.
- GitHub profile README alignment is planned but NOT automatically modified.

## Human review gates
GATE 1: approve brand/content/scope and any repository inspection findings.
GATE 2: approve implementation before code changes.
GATE 3: approve final preview before commit, push, or Vercel deployment.
