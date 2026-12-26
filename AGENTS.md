# Eats nRoots — Roasted Fox Nuts Storefront (`d:\eats`)

## Stack & Runtime
- **Framework:** React 19 + TypeScript + Vite 8 (`react-router-dom` v7)
- **Motion Engine:** GSAP 3 (`gsap`, `ScrollTrigger`, `SplitText`, `CustomEase`)
- **Fonts (100% Local / Offline):**
  - `Yusuke Din` (400, 500) via local `.otf` files in `public/assets/fonts/`
  - `Manrope` (400, 500, 600, 700) via `@fontsource/manrope`
  - `Great Vibes` (400) via `@fontsource/great-vibes`
- **Assets:** Custom studio Makhana photography, transparent PNG pouch cutouts, vector brand logos, and cart pouch icons stored locally in `public/assets/makhana/`.

## Commands
- `npm run dev` — Start local Vite dev server on `http://127.0.0.1:5173`
- `npm run build` — Run TypeScript check and production Vite bundle into `dist/`
- `npm run preview` — Preview production bundle on `http://127.0.0.1:4173`
- `npm run typecheck` — Strict TypeScript check (`tsc --noEmit`)
- `npm test` — Execute Vitest + React Testing Library test suite

## Boundaries & Maintenance Rules
- Keep all visual tokens, product catalog data (integer paise `pricePaise`), copy, and asset paths centralized in `src/content/` and `src/styles/`.
- Never hardcode external CDN URLs — every asset must point to `/assets/...`.
- Update `docs/00-MEMORY-MAP.md` whenever adding/renaming routes, components, or data contracts.
