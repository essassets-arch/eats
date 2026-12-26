# 03 — Visual Design System & Typography Tokens

## Brand Palette
- **Primary Canvas (`--light-tan`):** `#fefee8`
- **Brand Ink & Dark Band (`--brown`):** `#422922`
- **Warm Surface (`--cream`):** `#f9f0e3`
- **Product Card Fill:** `#f5eddf`
- **Highlight Accent (`--tan`):** `#e0c699`
- **Flavor Slider Card HSLA Tokens:**
  - Mocha Swirl: `hsla(16.67, 18.02%, 54.78%, 1)` (white text)
  - Caramel Driz: `hsla(23.33, 88.24%, 20%, 1)` (white text)
  - Coconut: `hsla(0, 2.33%, 66.27%, 1)` (white text)
  - Marshmellow: `hsla(0, 0%, 21.18%, 1)` (white text)
  - Maple Oat: `hsla(15.75, 34.19%, 45.88%, 1)` (white text)
  - Vanilla Bean: `hsla(38.4, 33.98%, 76.66%, 1)` (`#422922` brown text)

## Typography
- **Display / Headings:** `"Yusuke Din", Arial, sans-serif` (local `.otf`, 400 & 500) — uppercase H1–H3 at `0.9` line-height (`6rem` H1 / `4.5rem` H2 at `>=1440px`; `3rem` H1 / `3.5rem` H2 at `<=479px`).
- **Body / UI:** `Manrope, sans-serif` (`1.1rem` body, `1.3`–`1.4` line-height).
- **Founder Signature (`/about-01`):** `"Great Vibes", cursive` (`2rem`).

## Responsive Breakpoints
- Wide Desktop: `>= 1440px` (`--_sizes---container-width: 87.5rem`)
- Desktop: `992px – 1439px` (`--_sizes---container-width: 77.5rem`)
- Tablet: `<= 991px` (mobile hamburger menu activates; side columns collapse)
- Mobile Landscape: `<= 767px`
- Mobile Portrait: `<= 479px` (1-col product grid, reversed footer promo card on top)
