"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { useWishlist } from "../WishlistProvider/WishlistProvider";

function priceLabel(price: number) {
  return `${price.toLocaleString("en-EG")} EGP`;
}

export default function WishlistManager() {
  const { items, isLoading, error, refresh, remove } = useWishlist();
  const [removingId, setRemovingId] = useState<string | null>(null);

  async function handleRemove(productId: string) {
    setRemovingId(productId);
    try {
      await remove(productId);
      toast.success("Product removed from your wishlist.");
    } catch (requestError) {
      toast.error(requestError instanceof Error ? requestError.message : "Unable to remove this product.");
    } finally {
      setRemovingId(null);
    }
  }

  return (
    <>
      <section className="border-b border-[#edf0f2] bg-white">
        <div className="mx-auto w-[calc(100%-32px)] max-w-360 py-7 sm:w-[calc(100%-48px)] sm:py-8">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-sm text-[#84909e]">
            <Link href="/" className="hover:text-[#10a957]">Home</Link><span aria-hidden="true">/</span><span className="text-[#29384a]">Wishlist</span>
          </nav>
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#fff0f1] text-[#f04452]" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6"><path d="M20.8 8.8c0 5.3-8.8 10.1-8.8 10.1S3.2 14.1 3.2 8.8A4.3 4.3 0 0 1 12 6.9a4.3 4.3 0 0 1 8.8 1.9Z" /></svg>
            </span>
            <div>
              <h1 className="text-2xl font-bold text-[#18273a]">My Wishlist</h1>
              <p className="mt-0.5 text-sm text-[#84909e]">{isLoading ? "Loading saved items..." : `${items.length} ${items.length === 1 ? "item" : "items"} saved`}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto min-h-[55vh] w-[calc(100%-32px)] max-w-360 py-7 sm:w-[calc(100%-48px)] sm:py-8">
        {isLoading ? (
          <div role="status" className="rounded-xl border border-[#edf0f2] bg-white px-5 py-14 text-center text-sm text-[#697586]">Loading your wishlist...</div>
        ) : error ? (
          <div className="rounded-xl border border-[#f3d6d8] bg-white px-5 py-12 text-center">
            <p role="alert" className="text-sm text-[#c2414b]">{error}</p>
            <button type="button" onClick={() => void refresh()} className="mt-4 rounded-lg bg-[#10a957] px-4 py-2 text-sm font-semibold text-white hover:bg-[#078e47]">Try Again</button>
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-xl border border-[#edf0f2] bg-white px-5 py-14 text-center">
            <p className="text-lg font-semibold text-[#29384a]">Your wishlist is empty</p>
            <p className="mt-2 text-sm text-[#84909e]">Save products you love and find them here later.</p>
            <Link href="/shop" className="mt-5 inline-flex h-11 items-center justify-center rounded-lg bg-[#10a957] px-5 text-sm font-semibold text-white hover:bg-[#078e47]">Continue Shopping</Link>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-[#edf0f2] bg-white">
            <div className="hidden grid-cols-[minmax(0,1fr)_150px_150px_210px] items-center gap-4 bg-[#fafbfc] px-6 py-4 text-sm font-medium text-[#697586] md:grid">
              <span>Product</span><span>Price</span><span>Status</span><span className="text-center">Actions</span>
            </div>
            <ul>
              {items.map(({ product }) => (
                <li key={product._id} className="grid gap-4 border-t border-[#f0f2f4] px-4 py-4 first:border-t-0 sm:px-6 md:grid-cols-[minmax(0,1fr)_150px_150px_210px] md:items-center">
                  <div className="flex min-w-0 items-center gap-4">
                    <Link href={`/ProductDetails/${product._id}`} className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#f0f2f4] bg-[#fafbfc] p-2">
                      <Image src={product.imageCover} alt={product.title} fill sizes="80px" className="object-contain p-2" />
                    </Link>
                    <div className="min-w-0">
                      <Link href={`/ProductDetails/${product._id}`} className="line-clamp-2 text-sm font-semibold text-[#29384a] hover:text-[#10a957]">{product.title}</Link>
                      <p className="mt-1 truncate text-sm text-[#9aa4b2]">{product.category?.name || "FreshCart product"}</p>
                      <p className="mt-2 text-sm font-bold text-[#18273a] md:hidden">{priceLabel(product.price)}</p>
                    </div>
                  </div>
                  <strong className="hidden text-sm font-bold text-[#18273a] md:block">{priceLabel(product.price)}</strong>
                  <span className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${product.quantity > 0 ? "bg-[#eefbf3] text-[#15944a]" : "bg-[#fff1f1] text-[#c43c46]"}`}>
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />{product.quantity > 0 ? "In Stock" : "Out of Stock"}
                  </span>
                  <div className="flex items-center gap-2 md:justify-center">
                    <Link href={`/ProductDetails/${product._id}`} className="inline-flex h-10 flex-1 items-center justify-center rounded-lg bg-[#10a957] px-4 text-sm font-semibold text-white hover:bg-[#078e47] sm:flex-none">View Product</Link>
                    <button type="button" onClick={() => void handleRemove(product._id)} disabled={removingId === product._id} aria-label={`Remove ${product.title} from wishlist`} className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#e5e9ed] text-[#99a2ae] transition-colors hover:border-[#f4c7ca] hover:text-[#e04450] disabled:cursor-wait disabled:opacity-50">
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3" /></svg>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
        {!isLoading && !error && items.length > 0 && <Link href="/shop" className="mt-7 inline-flex items-center gap-2 text-sm text-[#697586] hover:text-[#10a957]"><span aria-hidden="true">←</span>Continue Shopping</Link>}
      </section>
    </>
  );
}
