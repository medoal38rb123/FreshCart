"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import type { CartProduct } from "@/src/app/cart/cart.interface";
import { useCart } from "../CartProvider/CartProvider";
import { getBackendToken } from "@/src/lib/auth";

export default function CartButton({
  product,
  count = 1,
  showLabel = false,
  className = "",
}: {
  product: CartProduct;
  count?: number;
  showLabel?: boolean;
  className?: string;
}) {
  const { items, isLoading, toggle } = useCart();
  const router = useRouter();
  const [isUpdating, setIsUpdating] = useState(false);
  const isInCart = items.some((item) => item.product._id === product._id);

  async function handleClick() {
    if (isUpdating) return;
    setIsUpdating(true);
    try {
      const token = await getBackendToken();
      if (!token) {
        const currentPage = `${window.location.pathname}${window.location.search}`;
        router.push(`/signin?callbackUrl=${encodeURIComponent(currentPage)}`);
        return;
      }
      const added = await toggle(product, count);
      toast.success(added ? `${product.title} added to your cart.` : `${product.title} removed from your cart.`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to update your cart.");
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isUpdating || isLoading || product.quantity < 1}
      aria-label={isInCart ? `Remove ${product.title} from cart` : `Add ${product.title} to cart`}
      aria-pressed={isInCart}
      className={className}
    >
      {isInCart ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="m5 12 4 4L19 6" /></svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M12 5v14M5 12h14" /></svg>
      )}
      {showLabel && <span>{isInCart ? "Remove from Cart" : "Add to Cart"}</span>}
    </button>
  );
}
