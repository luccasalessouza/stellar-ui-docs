# Stellar UI — React Documentation Template (Lite)

A modern, minimalist documentation portal template built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS v4**. Designed for fast setup, crisp typography, and zero-flash dark mode.

> **Live Demo:** `https://stellar-ui-docs-pro.pages.dev`

## Features

- **Zero-Flash Dark Mode:** Persisted in `localStorage`, falls back to `prefers-color-scheme`, and applies before first paint via an inline script in `index.html`.
- **Responsive Documentation Layout:** Sticky glassmorphic header, fixed desktop sidebar, and an accessible mobile slide-over drawer with overlay click and `Escape` key dismissal.
- **Tailwind CSS v4 + Typography:** CSS-first `@theme` design tokens in `src/index.css` paired with `@tailwindcss/typography` (`prose dark:prose-invert`).
- **Strictly Typed & Tested:** TypeScript strict mode, ESLint, Prettier, and Vitest with React Testing Library.

## Tech Stack

- **Core:** React 19, TypeScript (strict), Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), `@tailwindcss/typography`
- **Icons:** `lucide-react`
- **Testing & Quality:** Vitest, Testing Library, ESLint, Prettier

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/luccasalessouza/stellar-ui-docs.git
cd stellar-ui-docs

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open `http://localhost:5173` to preview the documentation portal locally.

### Available Scripts

| Script                 | Description                                       |
| ---------------------- | ------------------------------------------------- |
| `npm run dev`          | Start Vite development server                     |
| `npm run build`        | Type-check and build production bundle to `dist/` |
| `npm run preview`      | Preview the production build locally              |
| `npm test -- --run`    | Run unit tests with Vitest                        |
| `npm run lint`         | Run ESLint across the codebase                    |
| `npm run format:check` | Verify formatting with Prettier                   |

## Customization

- **Brand Palette & Fonts:** Edit the `@theme` tokens in `src/index.css`.
- **Navigation:** Update sections and pages in `src/data/navigation.ts`.
- **Pages:** Edit or add page components inside `src/pages/`.

---

## Upgrade to Stellar UI Pro

Need a complete, production-ready documentation system for a commercial product or SaaS? **Stellar UI Pro** builds on this foundation with:

- **Dynamic Markdown Engine:** File-based `/docs/:slug` routing powered by `react-router-dom` and `react-markdown`.
- **Syntax Highlighting & Copy Button:** Custom `CodeBlock` component with language highlighting and one-click copy feedback.
- **Instant Client-Side Search (`Ctrl+K` / `Cmd+K`):** Keyboard-driven modal filtering across page titles and full article content.
- **Auto-Generated Table of Contents:** Sticky right-hand outline with active section tracking as you scroll.
- **5 Complete Showcase Pages:** `Introduction`, `Quick Start`, `Theming`, `Components`, and `API Reference`.

> **Get Stellar UI Pro:** `https://luccasales.gumroad.com/l/stellar-ui-pro`
