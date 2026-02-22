# Project Guidelines

## Architecture

Single-page portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **shadcn/ui** (new-york style). Deploys to Vercel.

- One route (`src/app/page.tsx`) composes all section components in order
- Content is entirely static — no API routes, database, or CMS
- All portfolio data lives in `src/lib/constants.ts` as typed constants; components import data directly (no props drilling)
- Types are in `src/types/index.ts` — interfaces like `Project`, `Experience`, `Education`, `SkillCategory`

### Key directories

- `src/components/` — section components (Hero, About, Skills, Projects, Experience, Education, Contact, Footer, Navigation, BackToTop)
- `src/components/ui/` — shadcn/ui primitives (button, card, badge, input, textarea, separator, sheet)
- `src/lib/constants.ts` — all placeholder content (swap with real data here)
- `src/lib/utils.ts` — `cn()` helper (clsx + tailwind-merge)
- `src/types/index.ts` — TypeScript interfaces for data models

## Code Style

- **TypeScript strict mode** — no `any`, all data typed via interfaces in `src/types/index.ts`
- **Default exports** for all components: `export default function ComponentName()`
- **`"use client"` only when required** — browser APIs/state: `Navigation`, `Contact`, `BackToTop`, `ThemeProvider`; everything else is a React Server Component
- **Icons** from `lucide-react`, imported individually
- **Path alias** `@/*` maps to `./src/*`

## Styling

- **Tailwind CSS v4** — no `tailwind.config.ts`; all theme config via `@theme inline` in `src/app/globals.css`
- **shadcn/ui** components imported from `@/components/ui/*`; configured in `components.json`
- **Dark mode** — class-based via `next-themes` (`defaultTheme="dark"`, `attribute="class"`), `suppressHydrationWarning` on `<html>`
- **Color scheme** — indigo primary (`#6366f1` / `#818cf8`), dark background `#0b1121`, CSS custom properties
- **Section layout** — `mx-auto max-w-6xl px-4 sm:px-6 lg:px-8` container, `py-20 sm:py-28` vertical spacing; alternating `bg-muted/30`
- **Section headers** — numbered mono-font label + bold heading
- **Card pattern** — `border-border/50 bg-card/50 backdrop-blur-sm` with hover effects
- **Custom animations** — `animate-fade-in-up` + delay utilities in `globals.css`

## Build and Test

```bash
npm run dev      # Start dev server (next dev)
npm run build    # Production build (next build)
npm run start    # Serve production build
npm run lint     # ESLint (flat config, core-web-vitals + typescript)
```

Add shadcn components: `npx shadcn@latest add <component>`

## Project Conventions

- To add new portfolio content, edit only `src/lib/constants.ts` — components will automatically render it
- New section components should follow the existing pattern: import data from constants, use shadcn/ui primitives, be server components unless state is needed
- PostCSS uses only `@tailwindcss/postcss` (not legacy `tailwindcss` + `autoprefixer`)
- Fonts: Geist Sans + Geist Mono loaded via `next/font/google` in `layout.tsx`
