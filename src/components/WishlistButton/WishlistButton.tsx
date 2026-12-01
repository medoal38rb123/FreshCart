"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import type { WishlistProduct } from "@/src/app/wishlist/wishlist.interface";
import { useWishlist } from "../WishlistProvider/WishlistProvider";
import { getBackendToken } from "@/src/lib/auth";

export default function WishlistButton({
  product,
  className = "",
  showLabel = false,
}: {
  product: WishlistProduct;
  className?: string;
  showLabel?: boolean;
}) {
  const { items, isLoading, toggle } = useWishlist();
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const isSaved = items.some((item) => item.product._id === product._id);

  async function handleClick() {
    if (isSaving) return;
    setIsSaving(true);
    try {
      const token = await getBackendToken();
      if (!token) {
        const currentPage = `${window.location.pathname}${window.location.search}`;
        router.push(`/signin?callbackUrl=${encodeURIComponent(currentPage)}`);
        return;
      }
      const added = await toggle(product);
      toast.success(added ? `${product.title} added to your wishlist.` : `${product.title} removed from your wishlist.`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to update your wishlist.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isSaving || isLoading}
      aria-label={isSaved ? `${product.title} is in your wishlist` : `Add ${product.title} to wishlist`}
      aria-pressed={isSaved}
      className={className}
      style={{ color: isSaved ? "#ef4444" : undefined }}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill={isSaved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4.5 w-4.5">
        <path d="M20.8 8.8c0 5.3-8.8 10.1-8.8 10.1S3.2 14.1 3.2 8.8A4.3 4.3 0 0 1 12 6.9a4.3 4.3 0 0 1 8.8 1.9Z" />
      </svg>
      {showLabel && <span>{isSaved ? "Added to Wishlist" : "Add to Wishlist"}</span>}
    </button>
  );
}
