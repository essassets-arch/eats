import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getProductBySlug } from '../content/products';

export interface CartItem {
  slug: string;
  name: string;
  pricePaise: number;
  image: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  totalQuantity: number;
  subtotalPaise: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (slug: string, quantity?: number) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'eats_nroots_cart_v1';

const CartContext = createContext<CartContextValue | null>(null);

function loadStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is CartItem =>
          typeof item?.slug === 'string' &&
          typeof item?.name === 'string' &&
          typeof item?.pricePaise === 'number' &&
          typeof item?.image === 'string' &&
          typeof item?.quantity === 'number' &&
          item.quantity > 0
      )
      .map((item) => ({ ...item, quantity: Math.min(99, Math.floor(item.quantity)) }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => loadStoredCart());
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((slug: string, quantity = 1) => {
    const product = getProductBySlug(slug);
    if (!product) return;
    const safeQty = Math.max(1, Math.min(99, Math.floor(quantity) || 1));

    setItems((prev) => {
      const idx = prev.findIndex((i) => i.slug === slug);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: Math.min(99, next[idx].quantity + safeQty),
        };
        return next;
      }
      return [
        ...prev,
        {
          slug: product.slug,
          name: product.name,
          pricePaise: product.pricePaise,
          image: product.pouchImage,
          quantity: safeQty,
        },
      ];
    });
    setIsOpen(true);
  }, []);

  const updateQuantity = useCallback((slug: string, quantity: number) => {
    const safeQty = Math.floor(quantity);
    if (!Number.isFinite(safeQty) || safeQty <= 0) {
      setItems((prev) => prev.filter((i) => i.slug !== slug));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.slug === slug ? { ...i, quantity: Math.min(99, safeQty) } : i))
    );
  }, []);

  const removeItem = useCallback((slug: string) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalQuantity = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotalPaise = useMemo(
    () => items.reduce((sum, item) => sum + item.pricePaise * item.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isOpen,
      totalQuantity,
      subtotalPaise,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [items, isOpen, totalQuantity, subtotalPaise, openCart, closeCart, addItem, updateQuantity, removeItem, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
