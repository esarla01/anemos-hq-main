# ANEMOS — Next.js Frontend

A Next.js (App Router) port of the ANEMOS Wix/Astro site. It reproduces the same
visual design, styling, and functionality as a standalone React frontend.

## Stack

- **Next.js 14** (App Router)
- **React 18**
- **Tailwind CSS** (same theme tokens as the original: black background, `#00C2FF`
  cyan accent, Roboto for both `heading` and `paragraph`)
- **Framer Motion** for scroll/entrance animations
- **lucide-react** icons, **shadcn**-style `Button`

## Getting started

```bash
cd nextjs
npm install
npm run dev
```

Then open http://localhost:3000.

To build for production:

```bash
npm run build
npm start
```

## Pages

| Route         | Description                                                        |
| ------------- | ------------------------------------------------------------------ |
| `/`           | Home — hero, stats, product/how-it-works, insight cards, pricing, FAQ, waitlist & pre-order modals |
| `/product`    | Product highlights, key specs, comparison CTA                      |
| `/tech-specs` | Technical specifications and competitor comparison table           |
| `/membership` | Subscription plans, feature comparison, FAQ                        |
| `/customize`  | Interactive color/finish picker                                    |
| `/privacy`    | Privacy policy                                                     |

## Data

The original site pulled the Product, Tech Specs, Membership, and Customize
content from **Wix CMS collections** via `BaseCrudService`. To keep this frontend
fully standalone, that content now lives in [`lib/mock-data.ts`](./lib/mock-data.ts)
using the same record shapes. Replace those arrays with a real data source
(Wix SDK, a headless CMS, or a Next.js API route / server component fetch) without
changing the page components.

## Functionality preserved

- **Waitlist / pre-order modals** on the home page submit to the same Google Apps
  Script endpoint (`fetch` with `mode: 'no-cors'`) as the original.
- **Google Analytics** (`G-CE8KGF7RKJ`) is loaded via `next/script`.
- Scroll-aware sticky header, Framer Motion entrance animations, and the animated
  SVG insight cards are all carried over verbatim.

## Assets

Images (`anemos-device.jpg`, `anemos-lifestyle.jpg`, `anemos-logo.png`, etc.) live
in [`public/`](./public) and are copied from the original project.
