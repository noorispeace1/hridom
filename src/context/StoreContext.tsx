"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useState,
  useSyncExternalStore,
} from "react";
import type { CartItem, Product, ProductSize } from "@/types/store";

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  wishlistCount: number;
  subtotal: number;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isMenuOpen: boolean;
  isSignedIn: boolean;
  userEmail: string | null;
  setIsCartOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  setIsMenuOpen: (open: boolean) => void;
  addToCart: (
    product: Product,
    size: ProductSize,
    color?: string,
    qty?: number
  ) => void;
  removeFromCart: (productId: string, size: ProductSize, color: string) => void;
  updateQuantity: (
    productId: string,
    size: ProductSize,
    color: string,
    delta: number
  ) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  signInDemo: (email: string) => void;
  signOutDemo: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_CART_KEY = "hridom_cart_v1";
const STORAGE_WISHLIST_KEY = "hridom_wishlist_v1";
const STORAGE_USER_KEY = "hridom_user_v1";
const STORE_EVENT = "hridom-store-change";

const EMPTY_CART: CartItem[] = [];
const EMPTY_WISHLIST: string[] = [];

const parsedCache = new Map<string, { raw: string | null; value: unknown }>();

function readCachedStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    const cached = parsedCache.get(key);
    if (cached && cached.raw === raw) {
      return cached.value as T;
    }
    const parsed = raw ? (JSON.parse(raw) as T) : fallback;
    parsedCache.set(key, { raw, value: parsed });
    return parsed;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T | null) {
  if (typeof window === "undefined") return;
  try {
    if (value === null) {
      window.localStorage.removeItem(key);
      parsedCache.delete(key);
    } else {
      const raw = JSON.stringify(value);
      window.localStorage.setItem(key, raw);
      parsedCache.set(key, { raw, value });
    }
    window.dispatchEvent(new Event(STORE_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

function subscribeStorage(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(STORE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORE_EVENT, callback);
  };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const cart = useSyncExternalStore(
    subscribeStorage,
    () => readCachedStorage<CartItem[]>(STORAGE_CART_KEY, EMPTY_CART),
    () => EMPTY_CART
  );

  const wishlist = useSyncExternalStore(
    subscribeStorage,
    () => readCachedStorage<string[]>(STORAGE_WISHLIST_KEY, EMPTY_WISHLIST),
    () => EMPTY_WISHLIST
  );

  const userEmail = useSyncExternalStore(
    subscribeStorage,
    () => readCachedStorage<string | null>(STORAGE_USER_KEY, null),
    () => null
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const addToCart = useCallback(
    (product: Product, size: ProductSize, color?: string, qty = 1) => {
      const resolvedColor = color || product.colors[0]?.name || "Default";
      const current = readCachedStorage<CartItem[]>(
        STORAGE_CART_KEY,
        EMPTY_CART
      );
      const existing = current.find(
        (item) =>
          item.product.id === product.id &&
          item.size === size &&
          item.color === resolvedColor
      );
      const next = existing
        ? current.map((item) =>
            item.product.id === product.id &&
            item.size === size &&
            item.color === resolvedColor
              ? { ...item, quantity: item.quantity + qty }
              : item
          )
        : [...current, { product, size, color: resolvedColor, quantity: qty }];

      writeStorage(STORAGE_CART_KEY, next);
      setIsCartOpen(true);
    },
    []
  );

  const removeFromCart = useCallback(
    (productId: string, size: ProductSize, color: string) => {
      const current = readCachedStorage<CartItem[]>(
        STORAGE_CART_KEY,
        EMPTY_CART
      );
      const next = current.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.size === size &&
            item.color === color
          )
      );
      writeStorage(STORAGE_CART_KEY, next);
    },
    []
  );

  const updateQuantity = useCallback(
    (productId: string, size: ProductSize, color: string, delta: number) => {
      const current = readCachedStorage<CartItem[]>(
        STORAGE_CART_KEY,
        EMPTY_CART
      );
      const next = current
        .map((item) =>
          item.product.id === productId &&
          item.size === size &&
          item.color === color
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0);
      writeStorage(STORAGE_CART_KEY, next);
    },
    []
  );

  const clearCart = useCallback(() => {
    writeStorage(STORAGE_CART_KEY, EMPTY_CART);
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    const current = readCachedStorage<string[]>(
      STORAGE_WISHLIST_KEY,
      EMPTY_WISHLIST
    );
    const next = current.includes(productId)
      ? current.filter((id) => id !== productId)
      : [...current, productId];
    writeStorage(STORAGE_WISHLIST_KEY, next);
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const signInDemo = useCallback((email: string) => {
    writeStorage(STORAGE_USER_KEY, email);
  }, []);

  const signOutDemo = useCallback(() => {
    writeStorage<string>(STORAGE_USER_KEY, null);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;
  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        cartCount,
        wishlistCount,
        subtotal,
        isCartOpen,
        isSearchOpen,
        isMenuOpen,
        isSignedIn: Boolean(userEmail),
        userEmail,
        setIsCartOpen,
        setIsSearchOpen,
        setIsMenuOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        signInDemo,
        signOutDemo,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
