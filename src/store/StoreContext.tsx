import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { CartItem, Order, Product } from '@/types';
import { demoOrders, products as allProducts } from '@/data/catalog';

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export interface Toast {
  id: number;
  message: string;
  tone: 'success' | 'info' | 'error';
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  toasts: Toast[];
  addToCart: (productId: string, quantity?: number, variant?: string) => void;
  removeFromCart: (productId: string, variant?: string) => void;
  updateQuantity: (productId: string, quantity: number, variant?: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  placeOrder: () => Order | null;
  notify: (message: string, tone?: Toast['tone']) => void;
  dismissToast: (id: number) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

let toastSeq = 0;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => load('shego:cart', []));
  const [wishlist, setWishlist] = useState<string[]>(() => load('shego:wishlist', []));
  const [orders, setOrders] = useState<Order[]>(() => load('shego:orders', demoOrders));
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => localStorage.setItem('shego:cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('shego:wishlist', JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem('shego:orders', JSON.stringify(orders)), [orders]);

  const notify = useCallback((message: string, tone: Toast['tone'] = 'success') => {
    const id = ++toastSeq;
    setToasts((prev) => [...prev, { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const addToCart = useCallback(
    (productId: string, quantity = 1, variant?: string) => {
      setCart((prev) => {
        const idx = prev.findIndex((i) => i.productId === productId && i.variant === variant);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
          return next;
        }
        return [...prev, { productId, quantity, variant }];
      });
      notify('Produto adicionado ao carrinho');
    },
    [notify],
  );

  const removeFromCart = useCallback((productId: string, variant?: string) => {
    setCart((prev) => prev.filter((i) => !(i.productId === productId && i.variant === variant)));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number, variant?: string) => {
    setCart((prev) =>
      quantity <= 0
        ? prev.filter((i) => !(i.productId === productId && i.variant === variant))
        : prev.map((i) =>
            i.productId === productId && i.variant === variant ? { ...i, quantity } : i,
          ),
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        notify(exists ? 'Removido dos favoritos' : 'Adicionado aos favoritos', 'info');
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [notify],
  );

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const p = allProducts.find((pr: Product) => pr.id === item.productId);
        return p ? sum + p.price * item.quantity : sum;
      }, 0),
    [cart],
  );

  const cartCount = useMemo(() => cart.reduce((n, i) => n + i.quantity, 0), [cart]);

  const placeOrder = useCallback((): Order | null => {
    if (cart.length === 0) return null;
    const items = cart.map((i) => {
      const p = allProducts.find((pr) => pr.id === i.productId)!;
      return { productId: i.productId, quantity: i.quantity, price: p.price };
    });
    const order: Order = {
      id: `SG-2026-${Math.floor(1100 + Math.random() * 8900)}`,
      date: new Date().toISOString().slice(0, 10),
      status: 'Em processamento',
      items,
      total: cartSubtotal + (cartSubtotal >= 35 ? 0 : 3.5),
    };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    return order;
  }, [cart, cartSubtotal]);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const value: StoreContextValue = {
    cart,
    wishlist,
    orders,
    toasts,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    cartSubtotal,
    toggleWishlist,
    isWishlisted,
    placeOrder,
    notify,
    dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
