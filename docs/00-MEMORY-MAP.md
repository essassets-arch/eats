# 00 — Project Memory Map (`eats-nroots`)

## 1. Repository Ownership Map
- `public/assets/makhana/` — Studio Makhana photography & transparent PNG cutouts (6 flavors, hero pouch+bowl, floating roasted fox nut, crunch spice burst, pouring hand-pouch, 4-pack spread, variety box, brass-kadhai roasting, lifestyle scenes), `hero-makhana-banner.mp4` (1080p 16:9 zero-watermark Google Flow Veo 3.1 Hero Banner commercial video), plus trimmed transparent Eats nRoots™ brand logo variants (`enr-logo.png`, `enr-logo-light.png`, `enr-favicon.png`) sourced from `ENR LOGO-01.png`
- `public/assets/makhana/icons/` — Custom pouch cart icons & fallback SVG marks
- `src/components/BrandWordmark.tsx` — Brand logo switcher (deep forest-green `enr-logo.png` on cream surfaces, `#fefee8` `enr-logo-light.png` on dark espresso surfaces) + inline DOM `CurvedArchEmblem` rendered in `Yusuke Din`
- `src/components/IntroOverlay.tsx` — Full-viewport cream intro curtain featuring the Eats nRoots™ logo (`enr-logo.png`) on fresh load (~1.75s slide-up reveal, click/Escape skip, `prefers-reduced-motion` safe)
- `public/assets/fonts/` — Local `YusukeDIN-Regular.otf` & `YusukeDIN-Medium.otf`
- `src/styles/` — `stone-sip.css` (localized responsive layout system) + `interactions.css` (grid-area spans, Makhana background overrides, pouch cutout sizing, marquees, sliders, cart drawer, cookie banner)
- `src/content/` — Single source of truth for Makhana catalog (`products.ts`), localized media (`assets.ts`), reviews/FAQs/timeline (`siteData.ts`), and full journal articles (`blogs.ts`)
- `src/context/CartContext.tsx` — Persistent `localStorage` shopping cart (`eats_nroots_cart_v1`, integer paise totals)
- `src/hooks/useGsapAnimations.ts` — Scoped GSAP 3 animation engine (`gsap.context()`)

## 2. Single-Source Makhana Catalog (Integer Paise `pricePaise`)
- `peri-peri` — `Peri Peri` — `17900` (`₹ 179`, Best Seller, In Bestsellers)
- `himalayan-pink-salt` — `Himalayan Pink Salt` — `14900` (`₹ 149`, Best Seller, In Bestsellers)
- `cream-and-onion` — `Cream & Onion` — `17900` (`₹ 179`, Best Seller, In Bestsellers)
- `pudina-mint` — `Pudina Mint` — `16900` (`₹ 169`, Best Seller, In Bestsellers)
- `tangy-tomato` — `Tangy Tomato` — `16900` (`₹ 169`)
- `cheese-and-herbs` — `Cheese & Herbs` — `19900` (`₹ 199`)

## 3. Complete Route Table (13 Routes)
`/`, `/home-02`, `/about-01`, `/contact`, `/all-products`, `/category/all-products`, `/product/:slug` (6 flavors), `/blog-article/:slug` (2 Mithila/nutrition articles), `/privacy`, `/terms`, `/404`, `/401`.
