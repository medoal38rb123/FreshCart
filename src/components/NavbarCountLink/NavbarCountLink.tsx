"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useCart } from "../CartProvider/CartProvider";
import { useWishlist } from "../WishlistProvider/WishlistProvider";

interface NavbarCountLinkProps {
  href: string;
  label: string;
  kind: "wishlist" | "cart";
  children: ReactNode;
}

export default function NavbarCountLink({ href, label, kind, children }: NavbarCountLinkProps) {
  const { items: wishlistItems } = useWishlist();
  const { items: cartItems } = useCart();
  const count = kind === "wishlist"
    ? wishlistItems.length
    : cartItems.reduce((total, item) => total + item.count, 0);
  const badgeColor = kind === "wishlist" ? "bg-[#ed3347]" : "bg-[#10a957]";

  return (
    <Link
      href={href}
      aria-label={count ? `${label}, ${count} ${kind === "wishlist" ? "products" : "items"}` : label}
      className="relative grid h-9 w-6 place-items-center text-[#627084] transition-colors hover:text-[#0b9e4f] max-[680px]:w-5.5 max-[400px]:w-5 [&>svg]:h-6.25 [&>svg]:w-6.25 max-[680px]:[&>svg]:h-5.5 max-[680px]:[&>svg]:w-5.5 max-[400px]:[&>svg]:h-5 max-[400px]:[&>svg]:w-5"
    >
      {children}
      {count > 0 && (
        <span aria-hidden="true" className={`absolute -right-2 -top-1 grid h-5 min-w-5 place-items-center rounded-full border-2 border-white px-1 text-[10px] font-bold leading-none text-white ${badgeColor}`}>
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
