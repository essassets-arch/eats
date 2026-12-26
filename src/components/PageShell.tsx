import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface PageShellProps {
  title: string;
  description?: string;
  navVariant?: 'dark' | 'light';
  showNav?: boolean;
  showCart?: boolean;
  showFooter?: boolean;
  animateNavOnLoad?: boolean;
  children: React.ReactNode;
}

export function PageShell({
  title,
  description,
  navVariant = 'dark',
  showNav = true,
  showCart = true,
  showFooter = true,
  animateNavOnLoad = false,
  children,
}: PageShellProps) {
  useEffect(() => {
    document.title = title;
    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', description);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [title, description]);

  return (
    <>
      {showNav && (
        <Navbar
          variant={navVariant}
          showCart={showCart}
          animateOnLoad={animateNavOnLoad}
        />
      )}
      <main className="page-wrapper">{children}</main>
      {showFooter && <Footer />}
    </>
  );
}
