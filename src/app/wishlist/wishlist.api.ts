"use server";

import type { WishlistEntry, WishlistProduct } from "./wishlist.interface";

interface WishlistApiResponse<T> {
  message?: string;
  statusMsg?: string;
  data?: T;
}

async function requestWishlist<T>(token: string, path: string, init: RequestInit = {}): Promise<WishlistApiResponse<T>> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  if (!baseUrl) throw new Error("Wishlist service is not configured.");
  if (!token) throw new Error("Please sign in to use your wishlist.");
  const response = await fetch(`${baseUrl}/api/v1/wishlist${path}`, {
    ...init,
    headers: { "content-type": "application/json", token, Authorization: `Bearer ${token}`, ...init.headers },
  });
  const result = await response.json() as WishlistApiResponse<T>;
  if (!response.ok || result.statusMsg === "fail") throw new Error(result.message || "Unable to update your wishlist. Please try again.");
  return result;
}

export async function getWishlist(token: string): Promise<WishlistEntry[]> {
  const result = await requestWishlist<unknown[]>(token, "");
  return (result.data ?? []).flatMap((item): WishlistEntry[] => {
    if (!item || typeof item !== "object") return [];
    const record = item as Record<string, unknown>;
    const product = (record.product && typeof record.product === "object" ? record.product : record) as Partial<WishlistProduct>;
    if (!product._id || !product.title) return [];
    return [{ _id: typeof record._id === "string" ? record._id : product._id, product: product as WishlistProduct }];
  });
}

export async function addToWishlist(token: string, productId: string) {
  return requestWishlist<{ message?: string }>(token, "", { method: "POST", body: JSON.stringify({ productId }) });
}

export async function removeFromWishlist(token: string, productId: string) {
  return requestWishlist<{ message?: string }>(token, `/${encodeURIComponent(productId)}`, { method: "DELETE" });
}
