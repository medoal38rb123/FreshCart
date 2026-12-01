"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { addCartProduct, deleteCart, deleteCartProduct, getCart, updateCartProduct } from "@/src/app/cart/cart.api";
import type { CartItem, CartProduct } from "@/src/app/cart/cart.interface";
import { getBackendToken } from "@/src/lib/auth";

interface CartContextValue {
  cartId: string | null;
  items: CartItem[];
  isLoading: boolean;
  error: string;
  refresh: () => Promise<void>;
  toggle: (product: CartProduct, count?: number) => Promise<boolean>;
  updateCount: (productId: string, count: number) => Promise<void>;
  remove: (productId: string) => Promise<void>;
  clear: () => Promise<void>;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartId, setCartId] = useState<string | null>(null);
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    setIsLoading(true);
    setError("");
    try {
      const token = await getBackendToken();
      if (!token) {
        setCartId(null);
        setItems([]);
        return;
      }
      const cart = await getCart(token);
      setCartId(cart.cartId);
      setItems(cart.items);
    } catch (requestError) {
      setCartId(null);
      setItems([]);
      setError(requestError instanceof Error ? requestError.message : "Unable to load your cart.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const initialLoad = window.setTimeout(() => void refresh(), 0);
    const handleAuthChange = () => void refresh();
    window.addEventListener("cart:auth-changed", handleAuthChange);
    return () => {
      window.clearTimeout(initialLoad);
      window.removeEventListener("cart:auth-changed", handleAuthChange);
    };
  }, [refresh]);

  const toggle = useCallback(async (product: CartProduct, count = 1) => {
    const token = await getBackendToken();
    if (!token) throw new Error("Please sign in to use your cart.");
    const existingItem = items.find((item) => item.product._id === product._id);
    if (existingItem) {
      await deleteCartProduct(token, product._id);
      setItems((current) => current.filter((item) => item.product._id !== product._id));
      return false;
    }

    await addCartProduct(token, product._id);
    if (count > 1) await updateCartProduct(token, product._id, count);
    const cart = await getCart(token);
    setCartId(cart.cartId);
    setItems(cart.items);
    return true;
  }, [items]);

  const updateCount = useCallback(async (productId: string, count: number) => {
    const token = await getBackendToken();
    if (!token) throw new Error("Please sign in to use your cart.");
    const item = items.find((cartItem) => cartItem.product._id === productId);
    if (!item || count < 1 || count > item.product.quantity) return;
    await updateCartProduct(token, productId, count);
    setItems((current) => current.map((cartItem) => cartItem.product._id === productId
      ? { ...cartItem, count, price: cartItem.product.price }
      : cartItem));
  }, [items]);

  const remove = useCallback(async (productId: string) => {
    const token = await getBackendToken();
    if (!token) throw new Error("Please sign in to use your cart.");
    await deleteCartProduct(token, productId);
    setItems((current) => current.filter((item) => item.product._id !== productId));
  }, []);

  const clear = useCallback(async () => {
    const token = await getBackendToken();
    if (!token) throw new Error("Please sign in to use your cart.");
    await deleteCart(token);
    setItems([]);
  }, []);

  return <CartContext.Provider value={{ cartId, items, isLoading, error, refresh, toggle, updateCount, remove, clear }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider.");
  return context;
}
