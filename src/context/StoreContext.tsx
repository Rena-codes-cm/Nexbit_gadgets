import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { FREE_SHIPPING_THRESHOLD, PRODUCTS, Product, STANDARD_SHIPPING_FEE } from '../data/products';

export type ThemeMode = 'dark' | 'light';

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CartLine {
  product: Product;
  quantity: number;
  lineTotal: number;
}

export interface ToastMessage {
  id: string;
  text: string;
  tone?: 'info' | 'success';
}

interface StoreContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  cart: CartItem[];
  cartLines: CartLine[];
  cartCount: number;
  subtotal: number;
  shippingFee: number;
  total: number;
  freeShippingRemaining: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (productId: string, quantity?: number, openDrawer?: boolean) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  wishlist: string[];
  wishlistProducts: Product[];
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  showToast: (text: string, tone?: 'info' | 'success') => void;
}

const THEME_KEY = 'nexbit-theme';
const CART_KEY = 'nexbit-cart';
const WISHLIST_KEY = 'nexbit-wishlist';

const StoreContext = createContext<StoreContextValue | null>(null);

const readStoredCart = (): CartItem[] => {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (entry): entry is CartItem =>
          entry &&
          typeof entry.productId === 'string' &&
          typeof entry.quantity === 'number' &&
          entry.quantity > 0 &&
          PRODUCTS.some((p) => p.id === entry.productId && p.stock !== 'out-of-stock'),
      )
      .map((entry) => ({
        productId: entry.productId,
        quantity: Math.min(Math.floor(entry.quantity), 10),
      }));
  } catch {
    return [];
  }
};

const readStoredWishlist = (): string[] => {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (id): id is string => typeof id === 'string' && PRODUCTS.some((p) => p.id === id),
    );
  } catch {
    return [];
  }
};

const readStoredTheme = (): ThemeMode => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(readStoredTheme);
  const [cart, setCart] = useState<CartItem[]>(readStoredCart);
  const [wishlist, setWishlist] = useState<string[]>(readStoredWishlist);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage quota errors in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback((text: string, tone: 'info' | 'success' = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 2800);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const addToCart = useCallback(
    (productId: string, quantity = 1, openDrawer = false) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product || product.stock === 'out-of-stock') return;

      const maxQty = Math.min(product.stockCount || 10, 10);
      setCart((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        if (existing) {
          return prev.map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.min(item.quantity + quantity, maxQty) }
              : item,
          );
        }
        return [...prev, { productId, quantity: Math.min(Math.max(1, quantity), maxQty) }];
      });

      if (openDrawer) {
        setIsCartOpen(true);
      } else {
        showToast(`Added ${product.name} to cart`);
      }
    },
    [showToast],
  );

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    const maxQty = product ? Math.min(product.stockCount || 10, 10) : 10;
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId
          ? { ...item, quantity: Math.min(quantity, maxQty) }
          : item,
      ),
    );
  }, []);

  const removeFromCart = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      if (product) {
        showToast(`Removed ${product.name}`, 'info');
      }
    },
    [showToast],
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist],
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (product) showToast(`Removed ${product.name} from wishlist`, 'info');
          return prev.filter((id) => id !== productId);
        }
        if (product) showToast(`Saved ${product.name} to wishlist`);
        return [...prev, productId];
      });
    },
    [showToast],
  );

  const cartLines = useMemo<CartLine[]>(() => {
    return cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          product,
          quantity: item.quantity,
          lineTotal: product.price * item.quantity,
        };
      })
      .filter((line): line is CartLine => line !== null);
  }, [cart]);

  const cartCount = useMemo(
    () => cartLines.reduce((sum, line) => sum + line.quantity, 0),
    [cartLines],
  );

  const subtotal = useMemo(
    () => cartLines.reduce((sum, line) => sum + line.lineTotal, 0),
    [cartLines],
  );

  const shippingFee =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;

  const total = subtotal + shippingFee;
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((product) => wishlist.includes(product.id)),
    [wishlist],
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      theme,
      toggleTheme,
      cart,
      cartLines,
      cartCount,
      subtotal,
      shippingFee,
      total,
      freeShippingRemaining,
      isCartOpen,
      openCart,
      closeCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      wishlist,
      wishlistProducts,
      isWishlisted,
      toggleWishlist,
      toasts,
      dismissToast,
      showToast,
    }),
    [
      theme,
      toggleTheme,
      cart,
      cartLines,
      cartCount,
      subtotal,
      shippingFee,
      total,
      freeShippingRemaining,
      isCartOpen,
      openCart,
      closeCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      wishlist,
      wishlistProducts,
      isWishlisted,
      toggleWishlist,
      toasts,
      dismissToast,
      showToast,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export const useStore = (): StoreContextValue => {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
};
