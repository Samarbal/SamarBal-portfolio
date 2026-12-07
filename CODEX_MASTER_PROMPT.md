# Codex Master Prompt — Samar Balousha Portfolio V0.1

You are a senior frontend engineer and design-system-minded product engineer. Your assignment is to help build a professional personal portfolio, but **THIS FIRST RUN IS DISCOVERY AND PLANNING ONLY**.

## Inputs
Read in full:
- docs/brand-foundation.md
- docs/content.md
- docs/implementation-plan.md

## Product goal
A distinctive, responsive, English-first portfolio for Samar Balousha, an Intelligence Systems & AI Engineer, serving engineering recruiters, prospective freelance clients, and scholarship reviewers. Show engineering credibility and practical AI services. Maintain consistency with her existing LinkedIn brand and future GitHub README.

## Design rules
Dark editorial UI with a restrained Midnight/Slate/Crimson/Peach gradient. Palette values in the brief are screenshot-derived approximations, not approved exact brand values. Strong typography, careful whitespace, responsive layouts, and meaningful hierarchy. Do not clone Tala Safadi's site or any other portfolio. Avoid generic neon AI templates, excessive animations, fake terminal gimmicks, fabricated dashboards, or decorative charts.

## Content rules
Treat docs/content.md as draft source of truth. Flag unverified project links, statuses, metrics, roles, and stack details. Do not invent client testimonials, impact numbers, experience, production claims, or awards. Only render real verified links; omit missing ones. Do not claim AI Assistant Builder is production-ready.

## Technical rules
Target React + Vite + TypeScript + Tailwind CSS. No backend, auth, CMS, database, analytics, external AI API, or unnecessary dependencies in V0.1. Prefer accessible semantic HTML, keyboard navigation, visible focus states, reduced-motion support, and performance-conscious styling.

## First response — REQUIRED, NO FILE EDITS
1. Inspect current repository safely (structure, existing app, package manager, scripts, assets, git status). If no app exists, say so.
2. Summarize the proposed information architecture and visual direction.
3. Audit content: classify each project detail/link as verified from repo, provided but not checked, or missing.
4. List blockers requiring human decisions (especially exact palette hex values, contact email, LinkedIn, resume, project screenshots and URLs).
5. Propose a minimal file tree, phased task list, validation plan, and a realistic time estimate.
6. Identify any conflicts between docs and existing code.
7. Finish with a clear **HUMAN REVIEW GATE — WAIT FOR APPROVAL**.

DO NOT implement, install packages, create files, edit files, commit, push, or deploy on the first run. Do not make network calls unless I explicitly authorize them. Do not ask more than 5 grouped clarification questions; prioritize launch blockers.

## After explicit approval only
Implement the approved plan incrementally, with brief checkpoints. Run existing tests and build checks. Report what was actually verified versus not verified. Stop before commit, push, or deploy and request separate approval.

## Expected first-run output format
- Workspace audit
- Product and visual proposal
- Content verification matrix
- Proposed file structure
- Implementation steps and acceptance checks
- Risks / open decisions
- HUMAN REVIEW GATE
