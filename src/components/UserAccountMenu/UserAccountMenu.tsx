"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getSession, signOut as authSignOut } from "next-auth/react";

interface StoredUser {
  name: string;
  email?: string;
}

const menuItems = [
  { label: "MY Profile", href: "/profile/addresses", icon: "user" },
  { label: "MY Orders", href: "/orders", icon: "orders" },
  { label: "My Wishlist", href: "/wishlist", icon: "heart" },
  { label: "Addresses", href: "/profile/addresses", icon: "location" },
  { label: "Settings", href: "/profile/settings", icon: "settings" },
] as const;

function AccountIcon({ name, className = "h-4 w-4" }: { name: (typeof menuItems)[number]["icon"] | "logout"; className?: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "user") return <svg className={className} viewBox="0 0 24 24" {...common}><circle cx="12" cy="8" r="3.5" /><path d="M5 21v-1a7 7 0 0 1 14 0v1" /></svg>;
  if (name === "orders") return <svg className={className} viewBox="0 0 24 24" {...common}><path d="M4 7h16v14H4zM8 7V4h8v3M8 12h8m-8 4h5" /></svg>;
  if (name === "heart") return <svg className={className} viewBox="0 0 24 24" {...common}><path d="M20.8 8.8c0 5.3-8.8 10.1-8.8 10.1S3.2 14.1 3.2 8.8A4.3 4.3 0 0 1 12 6.9a4.3 4.3 0 0 1 8.8 1.9Z" /></svg>;
  if (name === "location") return <svg className={className} viewBox="0 0 24 24" {...common}><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
  if (name === "settings") return <svg className={className} viewBox="0 0 24 24" {...common}><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.2 1-1.5 2.6-1.5-.5a8 8 0 0 1-1.7 1l-.3 1.6h-3l-.3-1.6a8 8 0 0 1-1.7-1l-1.5.5-1.5-2.6 1.2-1a8 8 0 0 1 0-2l-1.2-1 1.5-2.6 1.5.5a8 8 0 0 1 1.7-1l.3-1.6h3l.3 1.6a8 8 0 0 1 1.7 1l1.5-.5 1.5 2.6-1.2 1a8 8 0 0 1 0 2Z" /></svg>;
  return <svg className={className} viewBox="0 0 24 24" {...common}><path d="M10 17l5-5-5-5m5 5H3m9-9h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" /></svg>;
}

function ProfileCircle() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="9" r="3" /><path d="M6.5 19a6 6 0 0 1 11 0" /></svg>;
}

export default function UserAccountMenu({ variant }: { variant: "top" | "icon" }) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [user, setUser] = useState<StoredUser | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    function readUser() {
      void getSession().then((session) => {
        setUser(session?.user ? { name: session.user.name || "My Account", email: session.user.email || undefined } : null);
      });
    }

    function closeOnOutsideClick(event: MouseEvent) {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) setIsOpen(false);
    }

    readUser();
    window.addEventListener("account:changed", readUser);
    window.addEventListener("storage", readUser);
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => {
      window.removeEventListener("account:changed", readUser);
      window.removeEventListener("storage", readUser);
      document.removeEventListener("mousedown", closeOnOutsideClick);
    };
  }, []);

  async function signOut() {
    await authSignOut({ redirect: false });
    setUser(null);
    setIsOpen(false);
    window.dispatchEvent(new Event("account:changed"));
    window.dispatchEvent(new Event("wishlist:auth-changed"));
    window.dispatchEvent(new Event("cart:auth-changed"));
    router.push("/signin");
  }

  if (variant === "top") {
    return user ? (
      <div className="flex items-center gap-4 whitespace-nowrap">
        <Link href="/profile/addresses" className="flex items-center gap-2 text-[#344256] hover:text-[#0b9e4f]"><AccountIcon name="user" /><span>{user.name}</span></Link>
        <button type="button" onClick={signOut} className="flex items-center gap-2 text-[#344256] hover:text-[#dc3545]"><AccountIcon name="logout" /><span>Sign Out</span></button>
      </div>
    ) : (
      <div className="flex items-center gap-7 max-[1160px]:gap-4.5 max-[680px]:hidden">
        <Link href="/signin" className="flex items-center gap-2.25 whitespace-nowrap hover:text-[#0b9e4f]">Sign In</Link>
        <Link href="/signup" className="flex items-center gap-2.25 whitespace-nowrap hover:text-[#0b9e4f]">Sign Up</Link>
      </div>
    );
  }

  if (!user) {
    return <Link href="/signin" className="inline-flex h-9 items-center justify-center rounded-lg bg-[#10a957] px-4 text-sm font-semibold text-white shadow-[0_3px_9px_rgb(16_169_87/20%)] transition-colors hover:bg-[#078e47]">Sign In</Link>;
  }

  return (
    <div ref={containerRef} className="relative">
      <button type="button" aria-label={isOpen ? "Close account menu" : "Open account menu"} aria-expanded={isOpen} onClick={() => setIsOpen((open) => !open)} className="grid h-9 w-9 place-items-center text-[#627084] transition-colors hover:text-[#0b9e4f]">
        <ProfileCircle />
      </button>
      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-xl border border-[#e8edf0] bg-white py-2 shadow-[0_10px_30px_rgb(20_36_56/18%)]">
          <div className="border-b border-[#edf0f2] px-4 py-3">
            <p className="truncate text-sm font-semibold text-[#263548]">{user?.name || "My Account"}</p>
            {user?.email && <p className="mt-0.5 truncate text-xs text-[#84909e]">{user.email}</p>}
          </div>
          {menuItems.map((item) => (
            <Link key={item.label} href={item.href} onClick={() => setIsOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#354255] transition-colors hover:bg-[#f3faf5] hover:text-[#109b50]">
              <span className="h-5 w-5"><AccountIcon name={item.icon} /></span>{item.label}
            </Link>
          ))}
          <div className="mt-1 border-t border-[#edf0f2] pt-1">
            {user ? (
              <button type="button" onClick={signOut} className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm font-medium text-[#dc3545] transition-colors hover:bg-[#fff4f4]">
                <span className="h-5 w-5"><AccountIcon name="logout" /></span>Sign Out
              </button>
            ) : (
              <Link href="/signin" onClick={() => setIsOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#354255] hover:bg-[#f3faf5]"><span className="h-5 w-5"><AccountIcon name="user" /></span>Sign In / Sign Up</Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
