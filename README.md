# Osumare Landing Page

Responsive React + Vite landing page built from the Osumare Real Estate Figma design.

## Features

- **Responsive layout** across desktop (`1440px`), tablet (`1024px`), and mobile (`<=768px` / `<=480px`) viewports
- **Optimized media assets**: WebP illustrations, icons, and portrait assets with explicit `width`/`height` attributes, eager loading + `fetchPriority="high"` for the hero illustration, and native `loading="lazy"` for below-the-fold images
- **Crisp scalable iconography**: Inline SVG icons for services, landscape highlights, quote mark, navigation arrows, contact details, and social links
- **Interactive components**:
  - Sticky header with smooth anchor navigation
  - Testimonial carousel with accessible keyboard-navigable preview modal (`Escape` to close, focus restoration)
  - FAQ accordion with `aria-expanded` / `aria-controls` / `role="region"` semantics (item 3 open by default per the Figma frame)
  - Contact form with accessible client-side validation and live status feedback
- **WCAG accessibility**: Skip link, semantic landmarks, single `<h1>` heading hierarchy, high-contrast color tokens, visible `:focus-visible` outlines, and `prefers-reduced-motion` support

## Getting Started

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

## Project Structure

- `src/components/` — Modular section components (`Header`, `Hero`, `DigitalMastery`, `Services`, `LandscapeInsights`, `ConversionSection`, `ExpertiseSection`, `PeaceOfMind`, `Testimonials`, `FAQ`, `ContactSection`, `Footer`, `Icons`)
- `src/data/content.js` — Copy and asset mappings for cards, testimonials, FAQs, and navigation
- `src/assets/images/` — Optimized WebP images extracted from the Figma exports
- `src/index.css` — Design tokens, reset, typography, and accessibility helpers
- `src/App.css` — Section layouts and responsive breakpoints
