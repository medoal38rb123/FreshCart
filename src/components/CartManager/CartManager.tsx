"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useCart } from "../CartProvider/CartProvider";
import { getBackendToken } from "@/src/lib/auth";

function priceLabel(price: unknown) {
  const amount = typeof price === "number" ? price : Number(price);
  return `${(Number.isFinite(amount) ? amount : 0).toLocaleString("en-EG")} EGP`;
}

export default function CartManager() {
  const { items, isLoading, error, refresh, updateCount, remove, clear } = useCart();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [isClearing, setIsClearing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const itemCount = items.reduce((sum, item) => sum + (Number(item.count) || 0), 0);
  const subtotal = items.reduce((sum, item) => {
    const price = Number(item.price);
    const count = Number(item.count);
    return sum + (Number.isFinite(price) ? price : 0) * (Number.isFinite(count) ? count : 0);
  }, 0);

  useEffect(() => {
    const syncAuthentication = () => { void getBackendToken().then((token) => setIsAuthenticated(Boolean(token))); };
    syncAuthentication();
    window.addEventListener("account:changed", syncAuthentication);
    window.addEventListener("storage", syncAuthentication);
    return () => {
      window.removeEventListener("account:changed", syncAuthentication);
      window.removeEventListener("storage", syncAuthentication);
    };
  }, []);

  async function changeCount(productId: string, count: number) {
    setBusyId(productId);
    try {
      await updateCount(productId, count);
    } catch (requestError) {
      toast.error(requestError instanceof Error ? requestError.message : "Unable to update the quantity.");
    } finally {
      setBusyId(null);
    }
  }

  async function removeItem(productId: string, title: string) {
    setBusyId(productId);
    try {
      await remove(productId);
      toast.success(`${title} removed from your cart.`);
    } catch (requestError) {
      toast.error(requestError instanceof Error ? requestError.message : "Unable to remove this product.");
    } finally {
      setBusyId(null);
    }
  }

  async function clearCart() {
    setIsClearing(true);
    try {
      await clear();
      toast.success("Your cart has been cleared.");
    } catch (requestError) {
      toast.error(requestError instanceof Error ? requestError.message : "Unable to clear your cart.");
    } finally {
      setIsClearing(false);
    }
  }

  return (
    <>
      <section className="mx-auto w-[calc(100%-32px)] max-w-360 py-7 sm:w-[calc(100%-48px)] sm:py-8">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-sm text-[#84909e]"><Link href="/" className="hover:text-[#10a957]">Home</Link><span aria-hidden="true">/</span><span className="text-[#29384a]">Shopping Cart</span></nav>
        <header className="mb-7 flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#10a957] text-white" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.9-1.5L21 8H6" /><circle cx="9.5" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></svg></span>
          <div><h1 className="text-2xl font-bold text-[#18273a] sm:text-3xl">Shopping Cart</h1><p className="mt-1 text-sm text-[#697586]">You have <strong className="text-[#10a957]">{isLoading ? "..." : itemCount}</strong> {itemCount === 1 ? "item" : "items"} in your cart</p></div>
        </header>

        {isLoading ? (
          <div role="status" className="rounded-xl border border-[#edf0f2] bg-white px-5 py-14 text-center text-sm text-[#697586]">Loading your cart...</div>
        ) : error ? (
          <div className="rounded-xl border border-[#edf0f2] bg-white px-5 py-14 text-center"><p role="alert" className="text-sm text-[#c2414b]">{error}</p><button type="button" onClick={() => void refresh()} className="mt-4 rounded-lg bg-[#10a957] px-4 py-2 text-sm font-semibold text-white hover:bg-[#078e47]">Try Again</button></div>
        ) : items.length === 0 ? (
          <div className="rounded-xl border border-[#edf0f2] bg-white px-5 py-14 text-center"><p className="text-lg font-semibold text-[#29384a]">Your cart is empty</p><p className="mt-2 text-sm text-[#84909e]">Browse the shop and add something fresh.</p><Link href="/shop" className="mt-5 inline-flex h-11 items-center justify-center rounded-lg bg-[#10a957] px-5 text-sm font-semibold text-white hover:bg-[#078e47]">Continue Shopping</Link></div>
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.8fr)_minmax(320px,.9fr)]">
            <div className="space-y-3">
              {items.map(({ product, count, price }) => (
                <article key={product._id} className="grid gap-4 rounded-2xl border border-[#edf0f2] bg-white p-4 shadow-[0_2px_5px_rgb(21_36_56/5%)] sm:grid-cols-[120px_minmax(0,1fr)_auto] sm:items-center sm:p-5">
                  <Link href={`/ProductDetails/${product._id}`} className="relative h-28 w-full overflow-hidden rounded-xl border border-[#f0f2f4] bg-[#fafbfc] p-2 sm:h-28 sm:w-28"><Image src={product.imageCover} alt={product.title} fill sizes="112px" className="object-contain p-2" /></Link>
                  <div className="min-w-0">
                    <Link href={`/ProductDetails/${product._id}`} className="line-clamp-2 text-base font-semibold text-[#18273a] hover:text-[#10a957]">{product.title}</Link>
                    {product.category?.name && <span className="mt-2 inline-flex rounded-full bg-[#effbf4] px-2.5 py-1 text-[11px] font-medium text-[#16934b]">{product.category.name}</span>}
                    <p className="mt-2 text-base font-bold text-[#10a957]">{priceLabel(price)}</p>
                    <div className="mt-3 inline-flex h-9 items-center gap-1 rounded-lg border border-[#e8ebee] bg-[#fafbfc] p-1">
                      <button type="button" aria-label={`Decrease ${product.title} quantity`} disabled={busyId === product._id || count <= 1} onClick={() => void changeCount(product._id, count - 1)} className="grid h-7 w-7 place-items-center rounded-md text-[#748092] hover:bg-white disabled:cursor-not-allowed disabled:opacity-40">−</button>
                      <span aria-live="polite" className="min-w-7 text-center text-sm font-semibold text-[#29384a]">{count}</span>
                      <button type="button" aria-label={`Increase ${product.title} quantity`} disabled={busyId === product._id || count >= product.quantity} onClick={() => void changeCount(product._id, count + 1)} className="grid h-7 w-7 place-items-center rounded-md bg-[#10a957] text-white hover:bg-[#078e47] disabled:cursor-not-allowed disabled:opacity-40">+</button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <p className="text-right text-xs text-[#9aa4b2]">Total <strong className="mt-0.5 block text-lg text-[#18273a]">{priceLabel(price * count)}</strong></p>
                    <div className="flex items-center gap-2">
                      <button type="button" aria-label={`Delete ${product.title} from cart`} disabled={busyId === product._id} onClick={() => void removeItem(product._id, product.title)} className="grid h-10 w-10 place-items-center rounded-xl border border-[#ffd9dc] bg-[#fff5f5] text-[#ef4444] hover:bg-[#ffe8e9] disabled:cursor-wait disabled:opacity-50"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3" /></svg></button>
                    </div>
                  </div>
                </article>
              ))}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#e8ebee] pt-5">
                <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-medium text-[#10a957] hover:underline"><span aria-hidden="true">←</span>Continue Shopping</Link>
                <button type="button" disabled={isClearing} onClick={() => void clearCart()} className="inline-flex items-center gap-2 text-sm font-medium text-[#84909e] hover:text-[#e04450] disabled:opacity-50"><span aria-hidden="true">▣</span>{isClearing ? "Clearing..." : "Clear all items"}</button>
              </div>
            </div>

            <aside className="overflow-hidden rounded-2xl border border-[#e9edf0] bg-white shadow-[0_2px_7px_rgb(20_36_56/5%)]">
              <h2 className="bg-[#111827] px-5 py-5 text-base font-bold text-white">Order Summary</h2>
              <div className="space-y-4 p-5">
                <div className="flex items-center justify-between gap-3 text-sm text-[#697586]"><span>Subtotal ({itemCount} items)</span><strong className="text-[#29384a]">{priceLabel(subtotal)}</strong></div>
                <div className="flex items-center justify-between gap-3 border-b border-[#edf0f2] pb-4 text-sm text-[#697586]"><span>Shipping</span><span className="text-right font-medium text-[#10a957]">Calculated at checkout</span></div>
                <div className="flex items-center justify-between gap-3 text-base font-bold text-[#29384a]"><span>Estimated Total</span><span className="text-[#10a957]">{priceLabel(subtotal)}</span></div>
                <Link href="/cart/checkout" className="flex h-12 items-center justify-center gap-2 rounded-lg bg-[#10a957] px-4 text-sm font-bold text-white shadow-[0_3px_8px_rgb(16_169_87/18%)] transition-colors hover:bg-[#078e47]">Process All Orders</Link>
                {isAuthenticated === false && <Link href="/signin" className="flex h-12 items-center justify-center gap-2 rounded-lg bg-[#10a957] px-4 text-sm font-bold text-white shadow-[0_3px_8px_rgb(16_169_87/18%)] hover:bg-[#078e47]">Login to Checkout</Link>}
                {isAuthenticated === false && <p className="text-center text-xs text-[#9aa4b2]">Don&apos;t have an account? <Link href="/signup" className="font-semibold text-[#10a957] hover:underline">Sign up</Link></p>}
                <ul className="space-y-2 border-t border-[#edf0f2] pt-4 text-xs text-[#84909e]"><li>✓ Your cart items will be saved</li><li>✓ Track your orders easily</li><li>✓ Access exclusive member deals</li></ul>
              </div>
            </aside>
          </div>
        )}
      </section>
    </>
  );
}
