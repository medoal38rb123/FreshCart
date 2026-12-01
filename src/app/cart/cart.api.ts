"use server";

import type { CartItem, CartProduct, CartSnapshot } from "./cart.interface";

interface CartApiResponse {
  message?: string;
  statusMsg?: string;
  cartId?: unknown;
  data?: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function requestCart(token: string, path = "", method = "GET", body?: unknown): Promise<CartApiResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  if (!baseUrl) throw new Error("Cart service is not configured.");
  if (!token) throw new Error("Please sign in to use your cart.");
  const response = await fetch(`${baseUrl}/api/v2/cart${path}`, {
    method,
    headers: { "content-type": "application/json", token, Authorization: `Bearer ${token}` },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  const responseText = await response.text();
  const result = responseText ? JSON.parse(responseText) as CartApiResponse : {};
  if (!response.ok || result.statusMsg === "fail") throw new Error(result.message || "Unable to update your cart. Please try again.");
  return result;
}

export async function getCart(token: string): Promise<CartSnapshot> {
  const result = await requestCart(token);
  const responseData = result.data;
  const payload = isRecord(responseData) && isRecord(responseData.cart)
    ? responseData.cart
    : responseData;
  const cartIdValue = (isRecord(payload) ? payload.cartId ?? payload._id : undefined)
    ?? (isRecord(responseData) ? responseData.cartId : undefined)
    ?? result.cartId;
  const cartId = typeof cartIdValue === "string" && cartIdValue.length > 0
    ? cartIdValue
    : null;
  const records = Array.isArray(payload)
    ? payload
    : isRecord(payload) && Array.isArray(payload.products)
      ? payload.products
      : [];
  const items = records.flatMap((entry): CartItem[] => {
    if (!entry || typeof entry !== "object") return [];
    const record = entry as Record<string, unknown>;
    const rawProduct = record.product && typeof record.product === "object" ? record.product : record;
    const product = rawProduct as Partial<CartProduct>;
    if (!product._id || !product.title) return [];
    const parsedCount = Number(record.count);
    const parsedPrice = Number(record.price ?? product.price);
    const count = Number.isFinite(parsedCount) && parsedCount > 0 ? parsedCount : 1;
    const price = Number.isFinite(parsedPrice) && parsedPrice >= 0 ? parsedPrice : 0;
    const safeProduct = {
      ...product,
      price: Number.isFinite(Number(product.price)) && Number(product.price) >= 0 ? Number(product.price) : price,
      quantity: Number.isFinite(Number(product.quantity)) ? Number(product.quantity) : count,
    } as CartProduct;
    return [{ product: safeProduct, count, price }];
  });

  return { cartId, items };
}

export async function addCartProduct(token: string, productId: string) {
  return requestCart(token, "", "POST", { productId });
}

export async function updateCartProduct(token: string, productId: string, count: number) {
  return requestCart(token, `/${encodeURIComponent(productId)}`, "PUT", { count });
}

export async function deleteCartProduct(token: string, productId: string) {
  return requestCart(token, `/${encodeURIComponent(productId)}`, "DELETE");
}

export async function deleteCart(token: string) {
  return requestCart(token, "", "DELETE");
}
