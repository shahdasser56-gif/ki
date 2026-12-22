"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { PRODUCTS, productById } from "@/data/catalog";

export type CartLine = { id: string; qty: number };

type ShopState = {
  hydrated: boolean;
  cart: CartLine[];
  wishlist: string[];
  cartCount: number;
  cartTotal: number;
  addToCart: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  isWished: (id: string) => boolean;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  activeProduct: string | null;
  openProduct: (id: string | null) => void;
  toast: string | null;
  notify: (message: string) => void;
};

const ShopContext = createContext<ShopState | null>(null);

const CART_KEY = "techverse.cart.v1";
const WISH_KEY = "techverse.wishlist.v1";

export function Providers({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const rawCart = localStorage.getItem(CART_KEY);
      const rawWish = localStorage.getItem(WISH_KEY);
      if (rawCart) setCart(JSON.parse(rawCart) as CartLine[]);
      if (rawWish) setWishlist(JSON.parse(rawWish) as string[]);
    } catch {
      /* ignore corrupted storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  const notify = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout((notify as unknown as { t?: number }).t);
    (notify as unknown as { t?: number }).t = window.setTimeout(
      () => setToast(null),
      2600,
    );
  }, []);

  const addToCart = useCallback(
    (id: string, qty = 1) => {
      setCart((prev) => {
        const found = prev.find((line) => line.id === id);
        if (found) {
          return prev.map((line) =>
            line.id === id ? { ...line, qty: Math.min(line.qty + qty, 99) } : line,
          );
        }
        return [...prev, { id, qty }];
      });
      const product = productById(id);
      notify(`${product?.name ?? "Item"} added to cart`);
    },
    [notify],
  );

  const setQty = useCallback((id: string, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((line) => line.id !== id)
        : prev.map((line) => (line.id === id ? { ...line, qty } : line)),
    );
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((line) => line.id !== id));
  }, []);

  const toggleWishlist = useCallback(
    (id: string) => {
      setWishlist((prev) => {
        const has = prev.includes(id);
        notify(has ? "Removed from wishlist" : "Saved to wishlist");
        return has ? prev.filter((x) => x !== id) : [...prev, id];
      });
    },
    [notify],
  );

  const cartTotal = useMemo(
    () =>
      cart.reduce((sum, line) => {
        const product = PRODUCTS.find((p) => p.id === line.id);
        return sum + (product ? product.price * line.qty : 0);
      }, 0),
    [cart],
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, line) => sum + line.qty, 0),
    [cart],
  );

  const value: ShopState = {
    hydrated,
    cart,
    wishlist,
    cartCount,
    cartTotal,
    addToCart,
    setQty,
    removeFromCart,
    clearCart: () => setCart([]),
    toggleWishlist,
    isWished: (id: string) => wishlist.includes(id),
    cartOpen,
    setCartOpen,
    activeProduct,
    openProduct: setActiveProduct,
    toast,
    notify,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside <Providers>");
  return ctx;
}
