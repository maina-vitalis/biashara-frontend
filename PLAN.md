# Biashara Softwares – Hero & Pricing: Development Plan

Source brief: https://github.com/BiasharaSoftwares/biashara-frontend-task
**Deadline:** Thursday 10 December 2026, 23:59 EAT.

## Scope

Build two sections at 390 / 768 / 1280 px (and everything in between):

1. **Header + Hero**: logo, nav links, "Get a quote" CTA, a working mobile menu, the headline, two CTAs, three check-marked benefits, and the mascot illustration with two floating "activity" cards.
2. **Pricing**: eyebrow, heading and subtext, a working One-off / Monthly toggle, and three cards rendered from data, plus a footnote.

Out of scope: other sections, backend, and real links (anchors such as `#pricing` are fine).

## Stack

Vite + React 19 + TypeScript + Tailwind CSS v4 + shadcn/ui (Radix base), `lucide-react` icons, and Inter via `@fontsource-variable/inter`.

## Design tokens → shadcn theme

| Brief token | Hex | shadcn variable / utility |
|---|---|---|
| Purple (primary) | `#5E17EB` | `--primary`, `--ring` → `bg-primary`, `ring-ring` |
| Orange (accent) | `#FF7A1F` | `--highlight` (custom) → `bg-highlight`, `text-highlight` |
| Navy (text) | `#1D0B45` | `--foreground` → `text-foreground` |
| Lavender (light bg) | `#F4EDFF` | `--secondary`, `--muted`, `--accent` → `bg-secondary` |
| Muted text | `#5B5475` | `--muted-foreground` |
| Borders | `#E7E3F0` | `--border`, `--input` |
| Peach (orange tint, chips) | `#FFEBDD`-ish | `--highlight-soft` (custom) |

- Radius: `--radius: 10px`, so `rounded-lg` = 10px (buttons) and custom `rounded-card` = 18px (cards). Chips and the toggle use `rounded-full`.
- Font: Inter. Headings `font-extrabold` (800), buttons and labels `font-medium`/`font-semibold`, body 400.
- Light theme only (the design has no dark mode).

## Folder structure (feature-based)

```
src/
├── app/
│   └── App.tsx                 # composes the page: <SiteHeader/>, <main>, sections
├── assets/                     # logo.png, mascots.png
├── components/
│   ├── ui/                     # shadcn primitives (button, toggle-group, …): generated
│   └── shared/                 # app-wide building blocks: Container, CheckItem,
│                               #   Eyebrow/Chip, SectionHeading
├── features/
│   ├── navigation/
│   │   ├── components/         # SiteHeader, DesktopNav, MobileNav, Logo
│   │   ├── data/nav-links.ts   # nav items array
│   │   └── index.ts            # public exports
│   ├── hero/
│   │   ├── components/         # HeroSection, HeroCopy, HeroIllustration, ActivityCard
│   │   ├── data/hero-content.ts
│   │   └── index.ts
│   └── pricing/
│       ├── components/         # PricingSection, BillingToggle, PricingCard, PriceDisplay
│       ├── data/plans.ts       # pricing plans array (single source of truth)
│       ├── lib/format-price.ts # Intl.NumberFormat for KES
│       ├── types.ts            # Plan, BillingCycle
│       └── index.ts
├── lib/utils.ts                # cn()
├── index.css                   # Tailwind + theme tokens
└── main.tsx
```

Rules: a feature exposes only what's in its `index.ts`, and features don't import from each other. Shared things go in `components/shared` or `lib`.

## Key decisions

- **Breakpoints:** mobile below 768 (`md`), tablet 768–1023, desktop from 1024 (`lg`). The hamburger shows below `lg`, matching the tablet design.
- **Hero layout:** stacked and centred below `lg`, two columns from `lg`. Floating activity cards are hidden on mobile (as in the design), with a flourish for `md` and up. On mobile, the CTAs go full width and the benefits stack.
- **Pricing grid:** 1 column on mobile; 2 columns on tablet with Custom spanning both; 3 columns on desktop. The "Most popular" card has a primary border, a shadow and an orange badge.
- **Billing toggle:** a shadcn `ToggleGroup` (`type="single"`, so it's keyboard accessible), with a `BillingCycle` value (`"one-off" | "monthly"`) held in `PricingSection` state. Cards show the selected price large and the other as the "or …" line (e.g. Monthly → "KES 2,500 /month · or KES 25,000 one-off"). Custom always shows "Let's talk".
- **Plans data:** `{ id, name, description, prices: { oneOff, monthly } | null, features[], cta: { label, variant }, featured? }`, formatted with `Intl.NumberFormat("en-KE")`.
- **Mobile menu:** a disclosure button (`aria-expanded`, `aria-controls`, label toggles "Open menu" / "Close menu") that opens a panel below the header. It closes on link click, on Escape and when resizing to `lg`. I chose this over a Sheet because it's simpler and matches the design.
- **Accessibility:** a landmark per section (`header`, `nav`, `main`, `section` + `aria-labelledby`); one `h1`; decorative images get `alt=""` and meaningful ones get real alt text; visible `focus-visible` rings in purple; a skip link; `lang="en"`.

## Tasks (one small commit or more each)

| # | Task | Done when |
|---|---|---|
| 1 | **Foundation**: git init; Inter font; brand theme tokens in `index.css`; copy logo and mascots; remove Vite template leftovers; create the feature folders; page title and favicon | The theme utilities render brand colours, and the build and lint pass |
| 2 | **Shared primitives**: tune the `Button` variants and sizes to the design (h-11/12, 10px radius, navy outline); add `Container`, `CheckItem`, `Chip`, `SectionHeading` | A demo page shows each primitive matching the design |
| 3 | **Navigation**: `SiteHeader` with logo, desktop nav (active "Home"), CTA, and the mobile menu toggle and panel | The menu opens and closes with mouse and keyboard below 1024px |
| 4 | **Hero**: copy column and the illustration (lavender circle, mascots, floating cards), responsive at the three sizes | Matches all three designs |
| 5 | **Pricing data and types**: `types.ts`, `plans.ts`, `formatPrice` | Typed, with no hard-coded prices in JSX |
| 6 | **Pricing UI**: `PricingSection`, `BillingToggle`, `PricingCard`, responsive grid, featured card | The toggle switches all prices, and the layout matches the three designs |
| 7 | **A11y and polish**: skip link, focus states, alt text audit, hover states, meta description, `prefers-reduced-motion` | Keyboard-only walkthrough works, with a clean Lighthouse a11y score |
| 8 | **Responsive QA**: check 390 / 768 / 1280 and the widths in between (320, 600, 900, 1440) | No overflow or awkward wrapping |
| 9 | **Ship**: push a public GitHub repo, deploy to Vercel, write the README (setup, structure, decisions) | Live URL works |
| 10 | **Submit**: email the repo link, the live link and a note of 150 words or fewer | Sent before the deadline |

Commit style: small, conventional (`feat(pricing): add billing toggle`, `chore: configure brand theme`).
