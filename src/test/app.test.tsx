import { describe, expect, it, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import fs from 'node:fs';
import path from 'node:path';
import { CartProvider } from '../context/CartContext';
import { AppRoutes } from '../App';
import { IntroOverlay } from '../components/IntroOverlay';
import { PRODUCTS, formatPriceInr } from '../content/products';
import { ASSETS } from '../content/assets';

function renderAt(initialRoute: string) {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <CartProvider>
        <AppRoutes />
      </CartProvider>
    </MemoryRouter>
  );
}

describe('Eats nRoots — Storefront Verification', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('keeps 100% of Makhana assets local in public/assets with zero missing files', () => {
    const publicRoot = path.resolve(process.cwd(), 'public');
    const pathsToCheck: string[] = [];

    const collect = (val: unknown) => {
      if (typeof val === 'string') {
        expect(val.startsWith('/assets/')).toBe(true);
        expect(val).not.toContain('cdn.prod.website-files.com');
        pathsToCheck.push(val);
      } else if (Array.isArray(val)) {
        val.forEach(collect);
      } else if (val && typeof val === 'object') {
        Object.values(val).forEach((v) => {
          if (typeof v === 'string' && v.startsWith('/assets/')) pathsToCheck.push(v);
          else if (Array.isArray(v) || (v && typeof v === 'object')) collect(v);
        });
      }
    };

    collect(ASSETS);
    for (const p of PRODUCTS) {
      pathsToCheck.push(p.pouchImage, p.pdpHeroImage, p.flavorThumbImage);
    }

    expect(pathsToCheck.length).toBeGreaterThan(50);
    for (const assetPath of pathsToCheck) {
      const fullPath = path.join(publicRoot, assetPath.replace(/^\//, ''));
      expect(fs.existsSync(fullPath), `Missing local asset: ${assetPath}`).toBe(true);
    }
  });

  it('formats INR prices accurately using integer paise', () => {
    expect(formatPriceInr(17900)).toBe('₹ 179');
    expect(formatPriceInr(14900)).toBe('₹ 149');
    expect(formatPriceInr(19900)).toBe('₹ 199');
    expect(formatPriceInr(35800)).toBe('₹ 358');
  });

  it('renders Homepage (/) with Makhana hero copy and all 6 Indian bestseller flavors', () => {
    renderAt('/');
    expect(
      screen.getByRole('heading', { level: 1, name: /Crisp Roasted Makhana, Perfectly Spiced/i })
    ).toBeInTheDocument();
    expect(screen.getByText('Peri Peri')).toBeInTheDocument();
    expect(screen.getByText('Himalayan Pink Salt')).toBeInTheDocument();
    expect(screen.getByText('Cream & Onion')).toBeInTheDocument();
    expect(screen.getByText('Pudina Mint')).toBeInTheDocument();
    expect(screen.getByText('Tangy Tomato')).toBeInTheDocument();
    expect(screen.getByText('Cheese & Herbs')).toBeInTheDocument();
    expect(screen.queryByText(/Stone Sip/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Makhana Craft/i)).not.toBeInTheDocument();
    expect(screen.getAllByAltText('Eats nRoots').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByRole('group', { name: 'Hero video controls' })).toBeInTheDocument();
    const muteBtn = screen.getByRole('button', { name: /Unmute hero video sound/i });
    fireEvent.click(muteBtn);
    expect(screen.getByRole('button', { name: /Mute hero video sound/i })).toBeInTheDocument();
  });

  it('renders /all-products (6 flavors) and /category/all-products (4 bestsellers)', () => {
    const { unmount } = renderAt('/all-products');
    expect(screen.getByRole('heading', { level: 1, name: 'All Flavors' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(6);
    unmount();

    renderAt('/category/all-products');
    expect(screen.getByRole('heading', { level: 1, name: 'Bestsellers' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  });

  it('adds Makhana pouches to cart from PDP, calculates INR subtotal, and switches Find in Stores tab', async () => {
    renderAt('/product/peri-peri');
    expect(screen.getByRole('heading', { level: 1, name: 'Peri Peri' })).toBeInTheDocument();

    const qtyInput = screen.getByLabelText('Quantity') as HTMLInputElement;
    fireEvent.change(qtyInput, { target: { value: '2' } });
    fireEvent.click(screen.getByRole('button', { name: /Add to cart/i }));

    await waitFor(() => {
      expect(screen.getByRole('dialog', { name: 'Your Cart' })).toBeInTheDocument();
    });
    expect(screen.getByText('₹ 358')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Remove Peri Peri from cart/i }));
    expect(screen.getByText('No items found.')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Close cart' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Find in Stores' }));
    expect(screen.getAllByAltText('Retail partner logo').length).toBe(8);
  });

  it('renders Home 02, About 01 (with Makhana FAQ), Journal Article, and Privacy routes cleanly', () => {
    const { unmount: u1 } = renderAt('/home-02');
    expect(screen.getByRole('heading', { level: 1, name: /Bold Roasted Crunch, Ready Anytime/i })).toBeInTheDocument();
    u1();

    const { unmount: u2 } = renderAt('/about-01');
    expect(screen.getByRole('heading', { level: 1, name: 'Our Story' })).toBeInTheDocument();
    const faqBtn = screen.getByRole('button', { name: 'What is makhana (fox nuts)?' });
    expect(faqBtn).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(faqBtn);
    expect(faqBtn).toHaveAttribute('aria-expanded', 'true');
    u2();

    const { unmount: u3 } = renderAt(
      '/blog-article/from-mithila-ponds-to-your-pouch-how-we-slow-roast-crunchy-makhana'
    );
    expect(
      screen.getByRole('heading', { level: 1, name: /From Mithila Ponds to Your Pouch/i })
    ).toBeInTheDocument();
    u3();

    const { unmount: u4 } = renderAt('/privacy');
    expect(screen.getByRole('heading', { level: 1, name: /Privacy Policy/i })).toBeInTheDocument();
    u4();
  });

  it('validates Contact form and confirms valid submissions', async () => {
    renderAt('/contact');
    fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/Please fill in your name and email/i);

    fireEvent.change(screen.getByLabelText('First Name'), { target: { value: 'Riya' } });
    fireEvent.change(screen.getByLabelText('Last Name'), { target: { value: 'Shah' } });
    fireEvent.change(screen.getByLabelText('E-mail'), { target: { value: 'riya@eatsnroots.in' } });
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Corporate Diwali gifting inquiry' } });
    fireEvent.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(screen.getByText(/Thank you! Your submission has been received!/i)).toBeInTheDocument();
    });
  });

  it('supports accessible Show/Hide password toggle on /401 and renders /404 without cart', async () => {
    const { unmount } = renderAt('/401');
    const passInput = screen.getByLabelText('Password') as HTMLInputElement;
    expect(passInput.type).toBe('password');

    const toggleBtn = screen.getByRole('button', { name: 'Show password' });
    fireEvent.click(toggleBtn);
    expect(passInput.type).toBe('text');

    fireEvent.change(passInput, { target: { value: 'wrong-pass' } });
    fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/Incorrect password/i);
    });
    unmount();

    renderAt('/404');
    expect(screen.getByRole('heading', { level: 1, name: 'Page Not Found' })).toBeInTheDocument();
    expect(screen.queryByLabelText(/Open cart/i)).not.toBeInTheDocument();
  });

  it('shows Eats nRoots intro overlay with logo on fresh load and dismisses smoothly', async () => {
    const origMatchMedia = window.matchMedia;
    window.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    })) as typeof window.matchMedia;

    try {
      render(<IntroOverlay />);
      const overlay = screen.getByRole('status', { name: 'Welcome to Eats nRoots' });
      expect(overlay).toBeInTheDocument();
      const logoImg = screen.getByAltText('Eats nRoots') as HTMLImageElement;
      expect(logoImg.getAttribute('src')).toBe('/assets/makhana/enr-logo.png');

      fireEvent.click(overlay);
      await waitFor(() => {
        expect(screen.queryByRole('status', { name: 'Welcome to Eats nRoots' })).not.toBeInTheDocument();
      });
    } finally {
      window.matchMedia = origMatchMedia;
    }
  });
});
