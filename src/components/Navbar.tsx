import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ASSETS } from '../content/assets';
import { NAV_COLUMNS } from '../content/siteData';
import { useCart } from '../context/CartContext';
import { AnimatedButton } from './AnimatedButton';
import { BrandWordmark } from './BrandWordmark';
import { CartDrawer } from './CartDrawer';
import { DropdownChevronIcon, HamburgerIcon } from './Icons';

interface NavbarProps {
  variant?: 'dark' | 'light';
  showCart?: boolean;
  animateOnLoad?: boolean;
}

export function Navbar({
  variant = 'dark',
  showCart = true,
  animateOnLoad = false,
}: NavbarProps) {
  const { pathname } = useLocation();
  const { totalQuantity, openCart } = useCart();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  // Close menus on route navigation
  useEffect(() => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Close menus on outside click/touch or Escape
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const isLight = variant === 'light';
  const wordmarkVariant = isLight ? 'nav-light' : 'nav-dark';
  const cartIconSrc = isLight ? ASSETS.cartIconLight : ASSETS.cartIconDark;

  const gsapProps = animateOnLoad
    ? { 'page-load': '', 'fade-up': '', duration: '0.3' }
    : {};

  return (
    <div
      ref={navRef}
      role="banner"
      className={`navigation w-nav${isLight ? ' ss-nav-light' : ''}`}
      {...gsapProps}
    >
      <div className="nav-container">
        <div className="navigation-row">
          {/* Tablet / Mobile brand logo */}
          <Link to="/" className="navigation-logo-link-tablet w-nav-brand">
            <BrandWordmark variant={wordmarkVariant} />
          </Link>

          <nav
            role="navigation"
            aria-label="Primary navigation"
            className={`navigation-menu-large w-nav-menu${mobileMenuOpen ? ' ss-mobile-open' : ''}`}
          >
            <div className="navigation-left-search">
              <div className="navigation-dropdown w-dropdown">
                <button
                  type="button"
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                  className={`navigation-dropdown-toggle w-dropdown-toggle${dropdownOpen ? ' w--open' : ''}`}
                  onClick={() => setDropdownOpen((o) => !o)}
                >
                  <div>All Pages</div>
                  <div className="dropdown-arrow w-embed">
                    <DropdownChevronIcon />
                  </div>
                </button>
                <div
                  className={`navigation-dropdown-list w-dropdown-list${dropdownOpen ? ' w--open' : ''}`}
                >
                  <div className="navigation-dropdown-card">
                    <div className="w-layout-hflex header-inner-column">
                      {NAV_COLUMNS.map((col) => (
                        <div key={col.title} className="foot-column">
                          <div className="nav-link text-weight-medium brown-tablet">
                            {col.title}
                          </div>
                          <div className="footer-links-wrapper-main">
                            {col.links.map((item) => {
                              const isCurrent = pathname === item.to;
                              return (
                                <Link
                                  key={item.to}
                                  to={item.to}
                                  aria-current={isCurrent ? 'page' : undefined}
                                  className={`link-main brown${isCurrent ? ' w--current' : ''}`}
                                  onClick={() => {
                                    setDropdownOpen(false);
                                    setMobileMenuOpen(false);
                                  }}
                                >
                                  {item.label}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop centered brand logo */}
            <Link
              to="/"
              aria-current={pathname === '/' ? 'page' : undefined}
              className={`navigation-logo-link-desktop w-nav-brand${pathname === '/' ? ' w--current' : ''}`}
            >
              <BrandWordmark variant={wordmarkVariant} />
            </Link>

            <div className="navigation-right-links">
              <AnimatedButton to="/all-products" label="Buy Now" variant="nav" />
            </div>
          </nav>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className={`menu-button-02 w-nav-button${mobileMenuOpen ? ' w--open' : ''}`}
            onClick={() => {
              setMobileMenuOpen((prev) => {
                const next = !prev;
                if (next) setDropdownOpen(true);
                return next;
              });
            }}
          >
            <HamburgerIcon />
          </button>
        </div>
      </div>

      {showCart && (
        <div className="w-commerce-commercecartwrapper cart">
          <button
            type="button"
            className="w-commerce-commercecartopenlink cart-button w-inline-block"
            aria-haspopup="dialog"
            aria-label={`Open cart (${totalQuantity} items)`}
            onClick={openCart}
          >
            <img
              loading="eager"
              src={cartIconSrc}
              alt="Cart"
              className="cart-icon"
            />
            <div
              className={`w-commerce-commercecartopenlinkcount cart-quantity${isLight ? ' light-tan' : ''}`}
            >
              {totalQuantity}
            </div>
          </button>
          <CartDrawer />
        </div>
      )}
    </div>
  );
}
