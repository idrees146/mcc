@AGENTS.md

# MCC Deveolper — Project Rules

> **Spelling note:** The company name is **MCC Deveolper** (NOT "Developer"). Always use this exact spelling in copy, headings, metadata, alt text, file names where relevant, and any user-facing string.

## 1. Component structure
- Break the UI into the **smallest reasonable components**.
- Place each component under `components/<area>/<subfolder>/<sample>.tsx` (nested folders are encouraged when it keeps things tidy).
- Each component lives in its own file and is imported from there. No giant page files.
- Co-locate component-only helpers/types next to the component; lift to `lib/` only when reused across areas.
- Page files in `app/` should compose components, not contain large amounts of markup.

## 2. Web dev best practices
- Semantic HTML (use `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<button>` — not `<div>` for everything).
- Accessibility: alt text on every image, label every form input, keyboard-navigable, sufficient color contrast, ARIA only where semantic HTML is insufficient.
- SEO: proper `metadata` exports, meaningful `<title>` and descriptions per route, Open Graph tags where relevant.
- Performance: `next/image` for all images, `next/font` for fonts, lazy-load heavy/below-the-fold sections, no oversized client bundles.
- Server Components by default; add `"use client"` only when interactivity (state, effects, browser APIs) requires it.
- TypeScript strict — no `any`, prop interfaces for every component.

## 3. Design fidelity
- The UI must match the Figma design **exactly**: spacing, typography, colors, radii, shadows, layout, hover/active states.
- Use design tokens (colors, spacing, radii) via Tailwind theme/CSS variables — no hardcoded hex values scattered through components.
- When a token is missing, add it to the theme rather than hardcoding it inline.

## 4. Clean & modular code
- Single responsibility per component.
- Reusable primitives (Button, Card, Section, Container, etc.) live in `components/ui/` (shadcn-style) and are composed by feature components.
- No dead code, no commented-out blocks, no unused imports.
- Consistent naming: `PascalCase` for components, `camelCase` for functions/vars, `kebab-case` for folders/files where appropriate.

## 5. Edge cases & responsiveness (mandatory for every page)
- **Every page must be fully responsive** across mobile (≤640px), tablet (641–1024px), and desktop (≥1025px). No horizontal scroll. No clipped content.
- Handle: empty states, long text/overflow, very long names, missing images, slow networks, loading states, error states, focus states, hover-vs-touch.
- Test the navigation/menu on mobile (hamburger or equivalent).
- Forms: validation, disabled-while-submitting, success/error feedback.
- All interactive elements have visible focus rings.

## 6. Images
- Use **dummy/placeholder images for now** (e.g., `https://placehold.co/...` or local placeholders in `public/`). They will be swapped for real assets later.
- Always include descriptive `alt` text even on placeholders.
- Use `next/image` with explicit `width`/`height` (or `fill` + sized parent).

## 7. Tech stack (already installed)
- Next.js 16 (App Router) — **read `node_modules/next/dist/docs/` for current APIs; do not assume training-data behavior**
- React 19
- Tailwind CSS v4
- shadcn/ui + Radix primitives
- lucide-react for icons
- `clsx` + `tailwind-merge` (via `cn()` helper in `lib/utils`) for class composition

## 8. Workflow expectations
- When given a Figma link, use the Figma MCP (`get_design_context`, `get_screenshot`, etc.) to read the design before coding.
- Build screens section-by-section as small components, then compose into the page.
- After implementing a screen, mentally walk through mobile → tablet → desktop and the edge cases above before reporting it complete.
