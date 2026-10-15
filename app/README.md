# Devlix Web

Next.js (App Router) project. Application source lives under `src/`.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script | Purpose |
|--------|---------|
| `npm run dev` | Local development server |
| `npm run build` | Production build |
| `npm start` | Serve production build |
| `npm run lint` | ESLint |

---

## Project files

`node_modules/` is omitted (dependencies only; not application code).

### Root config

| File | What it contains | Where it is used |
|------|------------------|------------------|
| `package.json` | Project name, scripts, dependencies | npm / Node tooling |
| `package-lock.json` | Locked dependency versions | `npm install` |
| `.gitignore` | Git ignore rules (`.next`, `node_modules`, env, etc.) | Git |
| `next.config.mjs` | Next.js config (React Compiler, Tailwind Turbopack) | Next.js build & `next dev` |
| `jsconfig.json` | Path alias `@/*` → `./src/*` | Imports like `@/components/...` |
| `eslint.config.mjs` | ESLint rules (Next.js core-web-vitals) | `npm run lint` |
| `AGENTS.md` | Auto-generated Next.js agent notes | Cursor / AI tooling (recreated by `next dev`) |
| `README.md` | This documentation | Developers |

### `public/`

Static assets served at the site root (`/filename`).

| File | What it contains | Where it is used |
|------|------------------|------------------|
| `favicon.png` | Browser tab icon | Set in `layout.js` metadata |
| `images/devlix-logo.png` | Brand logo | `Header` component |
| `images/hero-img.webp` | Hero showcase image | `Hero` component |

### `src/app/` (routes & global UI)

| File | What it contains | Where it is used |
|------|------------------|------------------|
| `layout.js` | Root HTML shell, Poppins font, Header, metadata | All routes automatically |
| `page.js` | Home page (`/`) UI | Rendered at `/` |
| `globals.css` | Theme CSS variables + Tailwind `@theme` + base `body` styles | Imported once in `layout.js` |
| `icon.png` | App icon (Next.js convention) | Favicon / PWA icon |
| `images/devlix-logo.png` | Source copy of logo | Kept as source asset |
| `images/favicon.png` | Source copy of favicon | Kept as source asset |

### `src/components/`

| File | What it contains | Where it is used |
|------|------------------|------------------|
| `Header.jsx` | Top bar + main nav (logo, links, Get Consultation, mobile menu) | Imported in `layout.js` on every page |
| `Hero.jsx` | Split hero: left copy/CTAs/trust row, right faded `hero-img.webp` + Free Consultation card | Imported in `page.js` |
| `HeroParticles.jsx` | Canvas network particles that follow the cursor | Imported in `Hero.jsx` |
| `LogoSlider.jsx` | Infinite partner logo marquee (Slack, Google, Airbnb, HubSpot, Microsoft) | Imported in `page.js` |
| `BenefitCards.jsx` | 3 benefit cards under hero (Web Design / Dev / SEO) | Imported in `page.js` |
| `HowItWorks.jsx` | 4-step process timeline + Get Started CTA | Imported in `page.js` |
| `Services.jsx` | Dark services panel with 8 cards + See More CTA | Imported in `page.js` |
| `Portfolio.jsx` | Portfolio gallery with filter tabs + project cards | Imported in `page.js` |
| `Packages.jsx` | Pricing plans with Monthly / Weekly toggle | Imported in `page.js` |
| `Stacks.jsx` | Tech stack grid (WordPress, .NET, Node, React, Next, etc.) | Imported in `page.js` |
| `Team.jsx` | Team grid with portraits + social links | Imported in `page.js` |
| `Testimonials.jsx` | Client testimonials carousel with dots + auto-slide | Imported in `page.js` |
| `Blogs.jsx` | Recent blogs grid with glass cards + light overlay hover | Imported in `page.js` |
| `FAQ.jsx` | FAQ accordion + project CTA card | Imported in `page.js` |
| `Newsletter.jsx` | Newsletter CTA + Three.js animated visual | Imported in `page.js` |
| `NewsletterVisual.jsx` | Glow label → 3D atom → cost graph sequence | Used by `Newsletter.jsx` |
| `TrustPoints.jsx` | 4 trust-building points with icons | Imported in `page.js` |
| `Contact.jsx` | Contact info + form | Imported in `page.js` (last) |
| `Footer.jsx` | Simple site footer with links + contact | Imported in `layout.js` |
| `Stats.jsx` | Animated counters (companies, projects, clients, years) | Imported in `page.js` |
| `About.jsx` | About Us split layout: media collage, play video, features, CTA | Imported in `page.js` |

---

## Theme colors

Defined in `src/app/globals.css` as CSS variables, and exposed to Tailwind via `@theme inline`.

| Token | Value | CSS / Tailwind |
|-------|-------|----------------|
| Primary | `#36B2CC` | `var(--primary)` / `bg-primary`, `text-primary` |
| Secondary | `#27373E` | `var(--secondary)` / `bg-secondary`, `text-secondary` |
| Blue | `#4776E6` | `var(--blue)` / `text-blue`, `bg-blue` |
| Mint | `#52D6B5` | `var(--mint)` / `bg-mint` |
| Amber | `#FFB84D` | `var(--amber)` / `bg-amber` |
| Purple | `#9B8AFB` | `var(--purple)` / `bg-purple` |
| BG main | `#FFFFFF` | `var(--bg-main)` / `bg-bg-main` |
| BG light | `#F7FAFC` | `var(--bg-light)` / `bg-bg-light` |
| BG cyan | `#E8F8FB` | `var(--bg-cyan)` / `bg-bg-cyan` |
| Text primary | `#27373E` | `var(--text-primary)` / `text-text-primary` |
| Text secondary | `#52656D` | `var(--text-secondary)` / `text-text-secondary` |
| Border | `#DCE5E8` | `var(--border)` / `border-border` |

Example:

```jsx
<div className="bg-bg-light text-text-primary border border-border">
  <span className="text-primary">Devlix</span>
</div>
```

---

## Where to add code

| Path | Purpose |
|------|---------|
| `src/app/` | Pages & layouts (routing) |
| `src/components/` | Reusable UI components (create when needed) |
| `src/lib/` | Helpers / utilities (create when needed) |
| `public/` | Static files (images, icons) |

Import with the alias:

```js
import Button from "@/components/Button";
```
