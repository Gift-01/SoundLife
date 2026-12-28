# Lifesound Production

Website for Lifesound Production, a professional audio production and sound solutions company.

Built with Next.js (App Router), React, TypeScript and Tailwind CSS.
UI components are copied from shadcn/ui.

## Commands

| Command             | Purpose                              |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Development server on localhost:3000 |
| `npm run build`     | Production build                     |
| `npm run start`     | Serve the production build           |
| `npm run lint`      | ESLint                               |
| `npm run typecheck` | Generate route types, then run `tsc` |

## Where things go

| Folder                     | Contents                                                        |
| -------------------------- | --------------------------------------------------------------- |
| `src/app/`                 | Routes, layouts and other route-level files only                |
| `src/components/ui/`       | shadcn/ui components, installed manually; see below             |
| `src/components/layout/`   | Header, footer, navigation, page containers                     |
| `src/components/sections/` | Page sections; see below                                        |
| `src/components/forms/`    | Contact and booking forms, form fields, audio file picker       |
| `src/components/portfolio/`| Project cards, filters, audio player, waveform                  |
| `src/components/pricing/`  | Package cards, quote calculator, price breakdown                |
| `src/data/`                | Static content: services, pricing, testimonials, portfolio      |
| `src/types/`               | Types shared by more than one file                              |
| `src/lib/`                 | Shared utility functions, no JSX                                |
| `public/`                  | Files served as-is from `/`: `images/`, `icons/`, `audio/`      |

Sections used by several pages live directly in `sections/`. Sections used by one page live in a
subfolder named after it, such as `sections/home/`. Move one up when a second page needs it.

Create these only when they are first needed:

- `src/hooks/` for a custom hook that more than one component uses
- `src/styles/` for shared styles that do not belong in `globals.css`
- `src/fonts/` for self-hosted fonts loaded with `next/font/local`

## Content that still has to be supplied

Mixing and mastering prices, the terms and the refund policy come from the company's own document.
Anything marked "Placeholder" on the site comes from these files:

| File                       | What to add                                                      |
| -------------------------- | ---------------------------------------------------------------- |
| `src/data/site.ts`         | Email, phone, WhatsApp, address, social links, photographs       |
| `src/data/pricing.ts`      | NGN prices, what the add-ons are, non-mixing prices              |
| `src/data/portfolio.ts`    | Projects, artwork and audio (not shown on any page at present)   |
| `src/data/about.ts`        | Homepage introduction, studio facts, and the engineer            |
| `src/data/testimonials.ts` | Real quotes, used with permission                                |
| `src/data/faqs.ts`         | Answers about the other services                                 |
| `src/data/policies.ts`     | `includedRevisions`, and the privacy policy text                 |

Before launch, set `NEXT_PUBLIC_SITE_URL` (see `.env.example`).

The forms are demonstrations: they validate input but send nothing. The sample audio was generated
for this project, so it has no copyright restrictions.

## Conventions

- Components: `PascalCase.tsx`. Files in `components/ui/` keep shadcn's `kebab-case.tsx` names.
- Style with Tailwind utilities and theme tokens (`bg-primary`, not `bg-[#b87956]`). Use a CSS
  Module beside the component only for what utilities express poorly.
- Hooks: `useThing.ts`. Data, lib and type files: `kebab-case.ts`.
- Use named exports. Next.js route files are the exception: they require default exports.
- Import across folders with `@/`, which maps to `src/`.
- Components are Server Components by default. Add `"use client"` only to the smallest component
  that needs state, effects, event handlers or browser APIs.
- `page.tsx` composes sections and sets metadata; it does not hold markup-heavy UI or content.

## shadcn/ui

Tailwind CSS is the styling system. shadcn/ui is only the source we copy component code from; we do
not use its stylesheet or its npm package.

Components are installed by hand from the [official docs](https://ui.shadcn.com/). Do not use the
shadcn CLI. There is no `components.json`, because only the CLI reads it.

To add a component, once a page needs it:

1. Check that it is not already in `src/components/ui/`.
2. Open its docs page, choose the **Base UI** version, then the **Manual** installation tab.
3. Install only the packages that its source imports and that `package.json` lacks.
4. Copy the source into `src/components/ui/<name>.tsx`. Keep its structure, props, variants and
   accessibility attributes.
5. Check that its classes are supported. `animate-in`, `fade-in-*` and `zoom-in-*` need
   `tw-animate-css`, which is not installed yet. `no-scrollbar`, `scroll-fade` and `shimmer` come
   from shadcn's stylesheet, so write the equivalent in `globals.css` if a component needs one, as
   was done for Accordion and Slider.
6. Run lint, typecheck and build, and try it in the browser before using it widely.

The palette is set as variables in `src/app/globals.css`; change it there, not in components. Pages are
cool off-white, cards and form fields are white, `surface-silver` marks out a section or panel, and `surface-charcoal` is for the navbar,
footer and dark sections. Main buttons are `brand`, the exact cyan of the logo, with charcoal text.
`primary` is for links, active and selected states, focus and small accents: it is a deeper cyan on
light surfaces and the logo's cyan on dark ones, because the logo's cyan is unreadable on off-white.

The official logo is `public/images/brand/lifesound-logo.png`, shown through `components/layout/Logo.tsx`.
Use it on dark surfaces only, and do not recolour it.

Headings use Manrope, through `text-hero` and `text-h1` to `text-h4`. Everything else uses Inter.
