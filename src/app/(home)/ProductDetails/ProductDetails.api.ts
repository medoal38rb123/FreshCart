import type { Data, ProductDetailsResponseType, ProductReviewsResponseType, Review } from "./ProductDetails.interface"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export async function getAllProducts(productId: string): Promise<Data> {
  if (!baseUrl) throw new Error("Product service is not configured.");
  const response = await fetch(`${baseUrl}/api/v1/products/${encodeURIComponent(productId)}`);
  if (!response.ok) throw new Error("Unable to load this product.");
  const result: ProductDetailsResponseType = await response.json();
  return result.data;
}

export async function getProductReviews(productId: string): Promise<Review[]> {
  if (!baseUrl) throw new Error("Product service is not configured.");
  const response = await fetch(`${baseUrl}/api/v1/products/${encodeURIComponent(productId)}/reviews`, { cache: "no-store" });
  if (!response.ok) throw new Error("Unable to load product reviews.");
  const result: ProductReviewsResponseType = await response.json();
  return Array.isArray(result.data) ? result.data : [];
}

export async function createProductReview(productId: string, review: string, rating: number, token: string): Promise<void> {
  if (!baseUrl) throw new Error("Product service is not configured.");
  if (!token) throw new Error("Please sign in to write a review.");
  const response = await fetch(`${baseUrl}/api/v1/products/${encodeURIComponent(productId)}/reviews`, {
    method: "POST",
    headers: { "content-type": "application/json", token, Authorization: `Bearer ${token}` },
    body: JSON.stringify({ review, rating }),
  });
  const result = await response.json().catch(() => ({})) as { statusMsg?: string; message?: string };
  if (!response.ok || result.statusMsg === "fail") throw new Error(result.message || "Unable to submit your review.");
}
