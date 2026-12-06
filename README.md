# Aqar Road

A real estate platform that connects property seekers with property owners and real estate agents.

Built with the Next.js App Router, Tailwind CSS v4, and shadcn/ui (Base UI), with first-class RTL support.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components, Partial Prefetching) |
| UI runtime | React 19 |
| Language | TypeScript 5 (strict) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) via `@tailwindcss/turbopack` |
| Components | [shadcn/ui](https://ui.shadcn.com) — `base-nova` style on [Base UI](https://base-ui.com) |
| Icons | [Lucide](https://lucide.dev) |
| Variants | `class-variance-authority` |
| Class merging | [`cn`](https://www.npmjs.com/package/cn) |
| Animation | `tw-animate-css` |
| Illustrations | [`@lottiefiles/react-lottie-player`](https://github.com/LottieFiles/lottie-react) |
| Internationalization | [`next-intl`](https://next-intl.dev) (Arabic default, English) |

## Requirements

- Node.js 20 or newer
- npm (a `package-lock.json` is committed)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page hot-reloads as you edit `src/app/(guest)/page.tsx`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with Turbopack |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint (`eslint-config-next`, core-web-vitals + TypeScript) |

## Project structure

```
src/
├── app/                        # App Router: route groups, layout, global styles
│   ├── (auth)/                 # Route group: authentication
│   │   └── signin/             #   /signin        → signin/page.tsx
│   ├── (guest)/                # Route group: public site
│   │   ├── page.tsx            #   /              (home)
│   │   ├── route-name/         # Add your public routes here
│   ├── layout.tsx              # Root layout (fonts, locale, RTL, providers)
│   ├── globals.css             # Tailwind entry + base styles + ds-* utilities
│   └── favicon.ico
├── assets/                     # Shared static assets
│   ├── icons/icons.tsx         # Re-exported icon components
│   └── images/images.tsx       # Re-exported image assets
├── config/                     # App configuration (env, performance)
├── core/                       # Cross-module app building blocks
│   └── ui-states/              # Loading, empty, error, not-found states
├── i18n/                       # Locale resolution (cookie-based) and actions
├── lib/
│   └── utils.ts                # `cn()` class-merge helper
├── messages/                   # Translation catalogs (ar.json, en.json)
├── modules/                    # One folder per feature module
│   ├── auth/                   # Auth module (components, hooks, types, utils)
│   └── guest/                  # Public-site module
│       ├── components/         #   atoms/ · molecules/ · organisms/
│       ├── hooks/
│       ├── types/
│       └── utils/
├── providers/                  # App-wide providers
├── shared/
│   ├── components/
│   │   ├── ui/                 # shadcn/ui primitives (button, direction, ...)
│   │   ├── atoms/              # Smallest reusable building blocks
│   │   ├── molucules/          # Compositions of atoms
│   │   ├── organisms/          # Larger, page-level compositions
│   │   └── grootstudio/        # Third-party/ported components (marquee)
│   ├── guards/                 # Route/access guards
│   ├── hooks/                  # Shared React hooks
│   ├── types/                  # Shared TypeScript types
│   └── utils/                  # Shared utilities
└── design-system/
    └── variables.css           # Design tokens + shadcn theme bridge
```

Imports use the `@/*` alias, which resolves to `src/*` (configured in `tsconfig.json`).

### Routes

Routes are plain folders under `src/app/`, and every folder that should be reachable gets a `page.tsx`. To add a route, create a folder inside the route group that matches its audience:

- `src/app/(guest)/` for public pages
- `src/app/(auth)/` for authentication pages

Group folders in parentheses are organizational only — they do not appear in the URL. A folder such as `privacy-policy/` becomes the path segment `/privacy-policy`, and nested folders create nested paths. Route-specific components live in the matching module's `components/` folder and are imported by the route's `page.tsx`.

### File naming

- Component files use **PascalCase** for `.tsx` files: `MapSection.tsx`, `TestimonialCard.tsx`.
- Every other file uses **kebab-case**: hooks, utilities, types, config, and data files (`use-media-query.ts`, `map-section.ts`).
- Route folders use **kebab-case** as well, since they become URL segments (`privacy-policy/`).

## Internationalization

The app supports Arabic (default) and English through `next-intl`:

- Catalogs live in `src/messages/` (`ar.json`, `en.json`).
- The active locale is stored in the `locale` cookie and resolved in `src/i18n/request.ts`.
- `setLocale(locale)` in `src/i18n/actions.ts` (a server action) switches the language.
- `<html lang>` and `dir` follow the active locale; Arabic renders RTL.

## UI and theming

shadcn/ui is configured in `components.json`:

- **Style:** `base-nova` (Base UI primitives)
- **Base color:** `neutral`
- **CSS variables:** enabled
- **RTL:** enabled
- **Aliases:** `@/shared/components/ui`, `@/shared/hooks`, `@/lib/utils`

### Adding components

```bash
npx shadcn@latest add <component>
```

Components are written to `src/shared/components/ui/`. For example, `button` and `direction` are already installed.

### Theme tokens

Color, radius, sidebar, chart, and project design tokens live in `src/design-system/variables.css`. They are exposed to Tailwind through `@theme inline`, and `src/app/globals.css` only contains the Tailwind imports, base styles, and `ds-*` utilities. The main font family is **Cairo** (loaded with `next/font` and all variable weights).

### Light only

The app is **light-only**. There are no dark-mode tokens or toggle, and `color-scheme: light` is set on `<html>` so native controls and scrollbars stay light regardless of the OS preference. shadcn's `dark:` utilities remain in the generated primitives but never activate because the `.dark` class is never applied.

### RTL

The app is set up for right-to-left layouts:

- `<html lang="ar" dir="rtl">` in `src/app/layout.tsx`
- Base UI's `DirectionProvider` wraps the app with `direction="rtl"`
- Generated shadcn components include RTL-aware classes

To add a second locale later, move `lang`/`dir` to a per-locale layout and switch the provider's `direction` accordingly.

## Modules

Each folder under `src/modules/` is a self-contained piece of the app, such as `guest` or `auth`. A module can own its API calls, components, hooks, types, and utilities, keeping that piece isolated from the rest of the app.

## Notes

- `AGENTS.md` is maintained automatically by `next dev` — commit it with your changes rather than removing it.
- `next.config.ts` enables Cache Components and Partial Prefetching, and registers the Tailwind Turbopack CSS loader.

## Deploy

The project deploys cleanly to [Vercel](https://vercel.com/new). Any Node host that supports Next.js works too — build with `npm run build` and start with `npm run start`. See the [Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying).
