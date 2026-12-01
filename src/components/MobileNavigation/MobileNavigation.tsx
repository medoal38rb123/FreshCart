"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getSession, signOut as authSignOut } from "next-auth/react";

function SearchIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="m16 16 4.2 4.2" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.8 8.8c0 5.3-8.8 10.1-8.8 10.1S3.2 14.1 3.2 8.8A4.3 4.3 0 0 1 12 6.9a4.3 4.3 0 0 1 8.8 1.9Z" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M2 3h2.4l2.2 11.1a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 1.9-1.5L22 7H6.1l-.4-2H2V3Zm6.4 14.2a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Zm9.1 0a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Z" />
    </svg>
  );
}

function HeadsetIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 13v-1a8.5 8.5 0 0 1 17 0v1" />
      <path d="M3.5 13h3v6h-1a2 2 0 0 1-2-2v-4Zm17 0h-3v6h1a2 2 0 0 0 2-2v-4Z" />
      <path d="M17.5 19c-.8 1.1-2.1 1.7-4 1.7" />
    </svg>
  );
}

export default function MobileNavigation() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [userName, setUserName] = useState("");
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function readUser() {
      void getSession().then((session) => setUserName(session?.user?.name || ""));
    }
    readUser();
    window.addEventListener("account:changed", readUser);
    window.addEventListener("storage", readUser);
    return () => {
      window.removeEventListener("account:changed", readUser);
      window.removeEventListener("storage", readUser);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement;
    const alreadyScrollLocked = document.body.classList.contains("overflow-hidden");
    document.body.classList.add("overflow-hidden");
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusableItems = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled), input:not(:disabled)',
      );
      const firstItem = focusableItems.item(0);
      const lastItem = focusableItems.item(focusableItems.length - 1);

      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem?.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (!alreadyScrollLocked) document.body.classList.remove("overflow-hidden");
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
  }

  async function signOut() {
    await authSignOut({ redirect: false });
    setUserName("");
    window.dispatchEvent(new Event("account:changed"));
    window.dispatchEvent(new Event("wishlist:auth-changed"));
    window.dispatchEvent(new Event("cart:auth-changed"));
    closeMenu();
    router.push("/signin");
  }

  return (
    <>
      <button
        type="button"
        className="grid h-11 w-11 place-items-center rounded-full bg-[#10a957] text-white shadow-[0_2px_4px_rgb(0_0_0_/_12%)] transition-colors hover:bg-[#078e47] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10a957]"
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-sidebar"
        onClick={() => setIsOpen(true)}
      >
        <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="Close navigation menu"
            onClick={closeMenu}
          />
          <aside
            ref={dialogRef}
            id="mobile-navigation-sidebar"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-navigation-title"
            className="relative z-10 flex h-full w-[min(364px,calc(100vw-36px))] flex-col overflow-y-auto bg-white text-[#253244] shadow-2xl"
          >
            <div className="flex min-h-20 items-center justify-between border-b border-[#edf0f3] px-5">
              <Link href="/" className="inline-flex items-center gap-2 text-[28px] font-bold tracking-[-1px] text-[#243747]" onClick={closeMenu}>
                <svg aria-hidden="true" className="h-9 w-9 text-[#10a94e]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 4h2l2.2 11.1a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 1.9-1.5L22 8H5" />
                  <path d="M8 8v7m3-7v7m3-7v7m3-7v7" />
                  <circle cx="8.5" cy="20" r="1" />
                  <circle cx="18" cy="20" r="1" />
                </svg>
                <span id="mobile-navigation-title">FreshCart</span>
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                className="grid h-11 w-11 place-items-center rounded-full bg-[#f1f3f5] text-[#536174] hover:bg-[#e7ebef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10a957]"
                aria-label="Close navigation menu"
                onClick={closeMenu}
              >
                <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
            </div>

            <form action="/search" role="search" className="border-b border-[#edf0f3] p-4" onSubmit={closeMenu}>
              <label className="sr-only" htmlFor="navbar-search-mobile">Search products and brands</label>
              <div className="flex h-[52px] items-center rounded-xl border border-[#e1e6ec] bg-[#fafbfc] py-1 pr-1 pl-4 focus-within:border-[#11a957] focus-within:shadow-[0_0_0_3px_rgb(17_169_87_/_10%)]">
                <input id="navbar-search-mobile" name="q" type="search" className="w-full min-w-0 border-0 bg-transparent text-sm text-[#263548] outline-none placeholder:text-[#929baa]" placeholder="Search products..." />
                <button type="submit" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#10a957] text-white hover:bg-[#078e47]" aria-label="Search">
                  <SearchIcon />
                </button>
              </div>
            </form>

            <nav aria-label="Mobile navigation" className="border-b border-[#edf0f3] px-5 py-4">
              <div className="flex flex-col gap-1 text-base text-[#344256]">
                <Link href="/" className="rounded-lg px-3 py-3 hover:bg-[#f4faf6] hover:text-[#0b9e4f]" onClick={closeMenu}>Home</Link>
                <Link href="/shop" className="rounded-lg px-3 py-3 hover:bg-[#f4faf6] hover:text-[#0b9e4f]" onClick={closeMenu}>Shop</Link>
                <div className="rounded-lg px-3 py-2">
                  <Link href="/categories" className="block py-1 hover:text-[#0b9e4f]" onClick={closeMenu}>Categories</Link>
                  <div className="ml-3 flex flex-col border-l border-[#e6ece8] pl-3 text-sm">
                    <Link href="/categories" className="py-2 text-[#697586] hover:text-[#0b9e4f]" onClick={closeMenu}>ALL Categories</Link>
                    <Link href="/categories?categoryName=Electronics" className="py-2 text-[#697586] hover:text-[#0b9e4f]" onClick={closeMenu}>Electronics</Link>
                    <Link href="/categories?categoryName=Women%27s%20Fashion" className="py-2 text-[#697586] hover:text-[#0b9e4f]" onClick={closeMenu}>Women&apos;s Fashion</Link>
                    <Link href="/categories?categoryName=Men%27s%20Fashion" className="py-2 text-[#697586] hover:text-[#0b9e4f]" onClick={closeMenu}>Man&apos;s Fashion</Link>
                    <Link href="/categories?categoryName=Beauty%20%26%20Health" className="py-2 text-[#697586] hover:text-[#0b9e4f]" onClick={closeMenu}>Beauty &amp; Health</Link>
                  </div>
                </div>
                <Link href="/brands" className="rounded-lg px-3 py-3 hover:bg-[#f4faf6] hover:text-[#0b9e4f]" onClick={closeMenu}>Brands</Link>
              </div>
            </nav>

            <nav aria-label="Shopping links" className="border-b border-[#edf0f3] px-5 py-4">
              <div className="flex flex-col gap-2">
                <Link href="/wishlist" className="flex items-center gap-3 rounded-lg px-3 py-2 text-base text-[#344256] hover:bg-[#f4faf6]" onClick={closeMenu}>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[#fff1f1] text-[#ff5260]"><HeartIcon /></span>
                  Wishlist
                </Link>
                <Link href="/cart" className="flex items-center gap-3 rounded-lg px-3 py-2 text-base text-[#344256] hover:bg-[#f4faf6]" onClick={closeMenu}>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[#effbf3] text-[#0da957]"><CartIcon /></span>
                  Cart
                </Link>
              </div>
            </nav>

            {userName ? (
              <div className="space-y-3 px-5 py-4">
                <p className="px-1 text-sm font-semibold text-[#344256]">Signed in as {userName}</p>
                <div className="grid grid-cols-2 gap-3">
                  <Link href="/profile" className="flex min-h-[50px] items-center justify-center rounded-xl bg-[#10a957] px-3 text-sm font-semibold text-white hover:bg-[#078e47]" onClick={closeMenu}>My Profile</Link>
                  <button type="button" onClick={signOut} className="flex min-h-[50px] items-center justify-center rounded-xl border border-[#f4c7ca] px-3 text-sm font-semibold text-[#dc3545] hover:bg-[#fff4f4]">Sign Out</button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 px-5 py-4">
                <Link href="/signin" className="flex min-h-[58px] items-center justify-center rounded-xl bg-[#10a957] px-4 text-base font-semibold text-white hover:bg-[#078e47]" onClick={closeMenu}>Sign In</Link>
                <Link href="/signup" className="flex min-h-[58px] items-center justify-center rounded-xl border-2 border-[#10a957] px-4 text-base font-semibold text-[#0b9e4f] hover:bg-[#f4faf6]" onClick={closeMenu}>Sign Up</Link>
              </div>
            )}

            <div className="mx-5 mb-5 flex items-center gap-3 rounded-2xl border border-[#edf0f3] bg-[#f8f9fa] p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#dcfce7] text-[#0da957]"><HeadsetIcon /></span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#536174]">Need Help?</p>
                <Link href="/support" className="text-sm font-medium text-[#0da957] hover:underline" onClick={closeMenu}>Contact Support</Link>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
