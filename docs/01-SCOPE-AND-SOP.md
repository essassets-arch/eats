# 01 — Scope & Standard Operating Procedure

## Locked Scope
- **Objective:** Faithful 1:1 local clone of `https://stone-sip-roaster.webflow.io/` built as a modular React + Vite + TypeScript + GSAP npm application running locally on `npm run dev`.
- **Pages Included:** Full multi-page experience across all 14 discovered Webflow routes (including all 6 individual Product Detail Pages and both CMS Blog Articles), plus Privacy Policy (`/privacy`) and Terms (`/terms`).
- **Interactive Functionality:**
  - Full client-side Shopping Cart drawer (Add to Cart from any PDP, quantity updates, remove items, live subtotal in integer cents, local demo checkout order confirmation).
  - Working Contact form with client validation, honeypot field, loading lock, and confirmation state.
  - Working Password-Protected demo page (`/401`) with accessible show/hide password toggle.
  - Interactive sliders (Homepage Reviews, Home 02 Flavors, Home 02 Testimonials, About Timeline), PDP `Buy Now` / `Find in Stores` tabs, FAQ accordions, `All Pages` navigation dropdown, mobile hamburger drawer, and ambient video Play/Pause toggle.
  - Full GSAP motion suite matching the live site (`words-slide-up`, `fade-up`, `slide-up-fast`, `scale-bounce`, `scale-up`, animated pill buttons, floating product cans + coffee splash hover, 3-photo hover stack).
- **100% Local Assets:** All fonts, photography, icons, video, and PDF downloads served from `public/assets/` with zero third-party CDN dependencies.

## Explicit Non-Goals
- No live payment processing or external Stripe/Shopify backend (checkout completes locally as an interactive order preview).
- No external database server required to boot `npm run dev`.
