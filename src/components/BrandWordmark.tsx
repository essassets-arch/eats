import { useId } from 'react';
import { ASSETS } from '../content/assets';

interface BrandWordmarkProps {
  variant?: 'nav-dark' | 'nav-light' | 'footer' | 'table';
  className?: string;
}

/**
 * Renders the Eats nRoots™ brand logo (trimmed transparent variants of ENR LOGO-01.png):
 * - Original deep forest-green logo on light cream surfaces (Navbar dark, Comparison Table)
 * - Cream #fefee8 logo variant on dark espresso surfaces (Footer, Contact hero Navbar)
 */
export function BrandWordmark({ variant = 'nav-dark', className }: BrandWordmarkProps) {
  const isLight = variant === 'nav-light' || variant === 'footer';
  const src = isLight ? ASSETS.logoLight : ASSETS.logoDark;

  const defaultClass =
    variant === 'footer'
      ? 'footer-logo ss-brand-wordmark'
      : variant === 'table'
        ? 'fact-logo-image ss-brand-wordmark'
        : variant === 'nav-light'
          ? 'nav-logo ss-brand-wordmark ss-logo-light'
          : 'nav-logo ss-brand-wordmark';

  return (
    <img
      src={src}
      alt="Eats nRoots"
      loading={variant === 'footer' || variant === 'table' ? 'lazy' : 'eager'}
      decoding="async"
      className={className ?? defaultClass}
    />
  );
}

/**
 * Inline SVG curved arch title for the Product Detail Page Section 3.
 * Renders directly in DOM so "Yusuke Din" displays cleanly with generous side margins.
 */
export function CurvedArchEmblem() {
  const pathId = useId();

  return (
    <svg
      viewBox="0 0 800 250"
      role="img"
      aria-label="Discover Eats nRoots"
      className="content-image _100 ss-curved-arch-svg"
    >
      <defs>
        <path id={pathId} d="M 55,228 A 345,142 0 0,1 745,228" fill="none" />
      </defs>
      <text
        fill="#422922"
        fontFamily='"Yusuke Din", Arial, sans-serif'
        fontWeight="500"
        fontSize="56"
        letterSpacing="3.2"
      >
        <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
          DISCOVER EATS NROOTS
        </textPath>
      </text>
    </svg>
  );
}
