
# AGENTS.md — Samar Portfolio

## 1. Project Overview

This repository contains the personal portfolio website of Samar Balousha, an Intelligent Systems & AI Engineer.

The portfolio showcases real engineering projects, technical expertise, professional experience, and opportunities for collaboration.

Primary audiences:
- AI and software engineering recruiters
- Engineering teams and technical leads
- Freelance clients and potential collaborators

The website must communicate engineering credibility while offering a distinctive, polished, and memorable user experience.

## 2. Technology Stack

Current project stack:
- React
- TypeScript
- Vite
- Tailwind CSS

Before implementing changes:
- Inspect `package.json` and the existing source structure.
- Reuse installed dependencies and established patterns.
- Do not assume additional libraries are installed.
- Prefer Motion for React for advanced animations, if justified.
- Use SVG and CSS for lightweight orbital graphics.
- Avoid introducing Three.js unless a genuine 3D requirement cannot be met efficiently otherwise.

## 3. Design Direction

Current creative direction:

**Soft Orbit — An Interactive Journey Through Intelligence**

Design principles:
- Minimalist editorial structure with immersive details.
- Warm, off-white default light theme.
- Elegant, intentional dark theme.
- Orbital systems, interconnected nodes, and subtle depth.
- Strong typography and generous whitespace.
- Professional, creative, technically credible appearance.

Target balance:
- 65% minimal and editorial.
- 35% immersive and interactive.

This ratio is a creative guideline, not a strict layout rule.

Avoid:
- Generic SaaS templates.
- Decorative bubbles without purpose.
- Excessive glassmorphism.
- Unnecessary neon effects.
- Distracting animations.
- Dense layouts and unreadable typography.

## 4. Design Tokens

Approved personal brand palette. Balance the page at about 60% warm ivory and soft beige, 30% deep plum and berry plum, and 10% bright berry. Do not introduce lime green or royal blue.

### Light Theme (Default)

- Background: `#F6EFE6` (Warm Ivory)
- Surface: `#FFF9F4`
- Neutral surface: `#E6D3BF` (Soft Beige)
- Primary text: `#2B2326` (Charcoal)
- Primary: `#4A1C2C` (Deep Plum)
- Secondary: `#7A2E4A` (Berry Plum)
- Accent: `#B83A6B` (Bright Berry — CTAs, focus, hover)

### Dark Theme

- Background: `#1A1014`
- Surface: `#2A1820`
- Primary text: `#F6EFE6`
- Body text: `#E6D3BF`
- Primary: `#4A1C2C` (Deep Plum)
- Secondary: `#7A2E4A` (Berry Plum)
- Accent: `#B83A6B` (Bright Berry)
- Accent text on dark: `#E7A0BE`

Use semantic design tokens rather than hardcoded colors throughout components.

Maintain sufficient contrast for readable text and interactive elements.

Theme switching must preserve content, navigation state, and usability.

## 5. Typography

Preferred font families:
- Space Grotesk — headings
- DM Sans — body text
- IBM Plex Mono — technical labels and metadata

Maintain clear hierarchy and consistent typography across sections.

Do not introduce additional font families without justification.

## 6. Interaction Philosophy

Interactions must have a purpose.

Every interactive element should:
- Communicate information.
- Guide navigation.
- Reveal content.
- Provide meaningful feedback.
- Improve the visitor's understanding of the work.

Preferred interactions:
- Interactive orbital navigation.
- Scroll-linked storytelling.
- Connected project nodes.
- Contextual project previews.
- Skill-to-project relationships.
- Subtle mouse-responsive effects.
- Smooth light/dark transitions.

Avoid animation for decoration alone.

Never sacrifice accessibility, performance, or readability for visual novelty.

## 7. Motion Guidelines

Use subtle, intentional animation.

Requirements:
- Prefer transform and opacity animations.
- Avoid unnecessary layout-triggering animations.
- Respect `prefers-reduced-motion`.
- Keep navigation functional without animations.
- Avoid scroll hijacking.
- Avoid continuous distracting motion.
- Ensure mobile interactions work without hover.

Do not add heavy animation dependencies without explaining their value.

## 8. Content Integrity

The portfolio represents real engineering work.

Rules:
- Never fabricate projects, metrics, employers, clients, or results.
- Do not invent performance improvements or business impact.
- Clearly distinguish prototypes from production applications.
- Clearly label conceptual previews and mockups.
- Preserve accurate project contributions.
- Do not exaggerate AI capabilities or engineering responsibilities.

Featured projects:
1. AI Assistant Builder
2. Smart Product Recommender
3. GitHub Portfolio Analyzer
4. TRENDY AI — Backend Engineering

Do not remove or rewrite existing portfolio content without reviewing its accuracy and purpose.

## 9. Code Quality

Follow these engineering standards:

- Use TypeScript types consistently.
- Prefer small, reusable React components.
- Separate content, presentation, and interaction logic where practical.
- Avoid unnecessary abstractions.
- Avoid duplicated components and styles.
- Follow existing project conventions.
- Use semantic HTML.
- Maintain keyboard accessibility.
- Provide accessible names for interactive controls.
- Avoid introducing console errors or warnings.

Prefer simple, maintainable solutions over clever but fragile implementations.

## 10. Responsive Design

Support desktop, tablet, and mobile.

Reference design widths:
- Desktop: 1440px
- Mobile: 390px

Requirements:
- No horizontal overflow.
- Readable typography at small widths.
- Touch-friendly controls.
- Simplified orbital interactions on mobile.
- Functional navigation without hover.
- No content hidden solely for aesthetic reasons.

## 11. Accessibility

Aim for WCAG 2.2 AA where practical.

Requirements:
- Keyboard navigation.
- Visible focus indicators.
- Semantic heading hierarchy.
- Meaningful alt text.
- Sufficient text contrast.
- Reduced-motion support.
- Accessible theme controls.
- No critical information available only through animation or hover.

## 12. Performance

Prioritize a fast, responsive portfolio.

- Avoid unnecessary JavaScript.
- Lazy-load noncritical assets.
- Optimize images and project previews.
- Prevent unnecessary React rerenders.
- Clean up animation listeners and observers.
- Prefer CSS and SVG over heavy graphics libraries when sufficient.
- Test performance on mobile.

Do not add dependencies merely for minor visual effects.

## 13. Agent Workflow

Before making changes:

1. Inspect the relevant files.
2. Understand the existing implementation.
3. Identify the smallest reasonable scope.
4. Explain the intended approach for substantial changes.
5. Preserve unrelated working functionality.

During implementation:

1. Make focused, incremental changes.
2. Reuse existing components and tokens.
3. Avoid unrelated refactoring.
4. Keep changes understandable and maintainable.
5. Do not replace real content with placeholder content.

After implementation:

1. Run available lint and type checks.
2. Run relevant tests, if configured.
3. Verify production build when possible.
4. Check responsive layouts.
5. Review keyboard and reduced-motion behavior.
6. Report what changed and what remains unverified.

Do not claim tests passed unless they were executed.

## 14. Change Management

For substantial visual or architectural changes:

- Start with one section or component.
- Validate the result before expanding the scope.
- Preserve the existing portfolio design until the new direction is approved.
- Do not rewrite the entire application unnecessarily.
- Do not delete project content or working integrations without explicit approval.

When requirements are ambiguous, make reasonable, reversible decisions and document assumptions.

## 15. Security and Repository Hygiene

- Never commit secrets or API keys.
- Do not expose environment variables in client-side code.
- Do not modify deployment configuration without justification.
- Do not delete files unrelated to the task.
- Avoid destructive Git commands.
- Do not commit or push unless explicitly requested.

## 16. Definition of Done

A task is complete when:

- The requested functionality works.
- The design follows the established visual identity.
- The implementation is responsive.
- Accessibility requirements are considered.
- Relevant checks pass.
- Existing functionality remains intact.
- No fabricated content is introduced.
- Any limitations are clearly reported.

## 17. Guiding Principle

**Build an experience that demonstrates engineering intelligence, not just visual creativity.**

The portfolio should be memorable because its design, interactions, content, and technical execution work together.
