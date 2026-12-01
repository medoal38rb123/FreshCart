"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { addToWishlist, getWishlist, removeFromWishlist } from "@/src/app/wishlist/wishlist.api";
import type { WishlistEntry, WishlistProduct } from "@/src/app/wishlist/wishlist.interface";
import { getBackendToken } from "@/src/lib/auth";

interface WishlistContextValue {
  items: WishlistEntry[];
  isLoading: boolean;
  error: string;
  refresh: () => Promise<void>;
  toggle: (product: WishlistProduct) => Promise<boolean>;
  remove: (productId: string) => Promise<void>;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<WishlistEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    setIsLoading(true);
    setError("");
    try {
      const token = await getBackendToken();
      if (!token) {
        setItems([]);
        return;
      }
      setItems(await getWishlist(token));
    } catch (requestError) {
      setItems([]);
      setError(requestError instanceof Error ? requestError.message : "Unable to load your wishlist.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const initialLoad = window.setTimeout(() => void refresh(), 0);
    const handleAuthChange = () => void refresh();
    window.addEventListener("wishlist:auth-changed", handleAuthChange);
    return () => {
      window.clearTimeout(initialLoad);
      window.removeEventListener("wishlist:auth-changed", handleAuthChange);
    };
  }, [refresh]);

  const toggle = useCallback(async (product: WishlistProduct) => {
    const token = await getBackendToken();
    if (!token) throw new Error("Please sign in to use your wishlist.");
    const productId = product._id;
    const isSaved = items.some((item) => item.product._id === productId);
    if (isSaved) {
      await removeFromWishlist(token, productId);
      setItems((current) => current.filter((item) => item.product._id !== productId));
      return false;
    }

    await addToWishlist(token, productId);
    setItems((current) => current.some((item) => item.product._id === productId)
      ? current
      : [...current, { _id: productId, product }]);
    return true;
  }, [items]);

  const remove = useCallback(async (productId: string) => {
    const token = await getBackendToken();
    if (!token) throw new Error("Please sign in to use your wishlist.");
    await removeFromWishlist(token, productId);
    setItems((current) => current.filter((item) => item.product._id !== productId));
  }, []);

  return <WishlistContext.Provider value={{ items, isLoading, error, refresh, toggle, remove }}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used within WishlistProvider.");
  return context;
}
