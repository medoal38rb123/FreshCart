"use client";

import { useState } from "react";
import Link from "next/link";
import type { CartProduct } from "@/src/app/cart/cart.interface";
import CartButton from "../CartButton/CartButton";

export default function ProductCartControls({ product }: { product: CartProduct }) {
  const [count, setCount] = useState(1);
  const total = product.price * count;

  return (
    <>
      <div className="mt-7 flex flex-wrap items-center gap-4">
        <div className="inline-flex h-11 items-center rounded-lg border border-[#dfe4e8] text-[#29384a]">
          <button type="button" aria-label="Decrease quantity" disabled={count <= 1} onClick={() => setCount((value) => Math.max(1, value - 1))} className="grid h-full w-10 place-items-center text-lg disabled:opacity-40">−</button>
          <span className="min-w-8 text-center text-sm">{count}</span>
          <button type="button" aria-label="Increase quantity" disabled={count >= product.quantity} onClick={() => setCount((value) => Math.min(product.quantity, value + 1))} className="grid h-full w-10 place-items-center text-lg disabled:opacity-40">+</button>
        </div>
        <span className="text-sm text-[#687587]">Total: <strong className="text-[#18273a]">{total.toLocaleString("en-EG")} EGP</strong></span>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <CartButton product={product} count={count} showLabel className="flex h-12 items-center justify-center gap-2 rounded-lg bg-[#10ae58] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#078e47] disabled:cursor-not-allowed disabled:opacity-60" />
        <Link href="/cart" className="flex h-12 items-center justify-center rounded-lg border border-[#10ae58] px-5 text-sm font-semibold text-[#0a9b4e] transition-colors hover:bg-[#f0faf4]">Buy Now</Link>
      </div>
    </>
  );
}
