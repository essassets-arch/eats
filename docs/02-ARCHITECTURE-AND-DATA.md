# 02 — Architecture & Data Flow

## Module Layers
1. **Content & Assets Layer (`src/content/`):** Pure immutable TypeScript modules mapping all local `/assets/...` paths, 6 cold brew SKU records (with integer `priceCents`), testimonials, timeline cards, FAQs, press tracks, retailer logos, and blog articles.
2. **State Layer (`src/context/CartContext.tsx`):** React Context + `localStorage` persistence (`stone_sip_cart_v1`) managing cart items, drawer visibility, total item badge count, and exact integer-cent subtotal formatting.
3. **Motion Layer (`src/hooks/useGsapAnimations.ts`):** Scoped `gsap.context()` lifecycle hook triggered per route so all ScrollTriggers, SplitText instances, button timelines, and hover listeners initialize cleanly on route entry and revert cleanly on unmount (zero memory leaks).
4. **Presentation Layer (`src/components/`, `src/pages/`):** Clean semantic React components leveraging localized Stone Sip visual rules (`src/styles/stone-sip.css` + `src/styles/interactions.css`) and wrapped in a top-level `ErrorBoundary`.
