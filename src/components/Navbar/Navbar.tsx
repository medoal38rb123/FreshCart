import Link from "next/link";
import MobileNavigation from "../MobileNavigation/MobileNavigation";
import UserAccountMenu from "../UserAccountMenu/UserAccountMenu";
import NavbarCountLink from "../NavbarCountLink/NavbarCountLink";

const categoryMenuItems = [
  { label: "ALL Categories", href: "/categories" },
  { label: "Electronics", href: "/categories?categoryName=Electronics" },
  { label: "Women's Fashion", href: "/categories?categoryName=Women%27s%20Fashion" },
  { label: "Man's Fashion", href: "/categories?categoryName=Men%27s%20Fashion" },
  { label: "Beauty & Health", href: "/categories?categoryName=Beauty%20%26%20Health" },
];

function CartIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.9-1.5L21 8H6" />
      <path d="M9 8v7m3-7v7m3-7v7m3-7v7" />
      <circle cx="9.5" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.8 8.8c0 5.3-8.8 10.1-8.8 10.1S3.2 14.1 3.2 8.8A4.3 4.3 0 0 1 12 6.9a4.3 4.3 0 0 1 8.8 1.9Z" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="m16 16 4.2 4.2" />
    </svg>
  );
}

function HeadsetIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.5 13v-1a8.5 8.5 0 0 1 17 0v1" />
      <path d="M3.5 13h3v6h-1a2 2 0 0 1-2-2v-4Zm17 0h-3v6h1a2 2 0 0 0 2-2v-4Z" />
      <path d="M17.5 19c-.8 1.1-2.1 1.7-4 1.7" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m3.5 6 4.5 4 4.5-4" />
    </svg>
  );
}

export default function Navbar() {
  return (
    <header className="z-10 w-full bg-white text-[#253244] fixed top-0">
      <div className="min-h-11.5 border-b border-[#edf0f3] text-[#677386] text-sm max-[1023px]:hidden">
        <div className="mx-auto flex min-h-11.25 w-[min(1710px,calc(100%-64px))] items-center justify-between gap-6 max-[1160px]:w-[calc(100%-40px)] max-[680px]:min-h-8.75 max-[680px]:w-[calc(100%-28px)]">
          <div className="flex items-center gap-7 max-[680px]:gap-0">
            <span className="flex items-center gap-2.25 whitespace-nowrap">
              <svg
                aria-hidden="true"
                className="h-3.75 w-3.75 shrink-0 text-[#11a957]"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M3 5h11a2 2 0 0 1 2 2v1h2.2a2 2 0 0 1 1.6.8l1.7 2.3a2 2 0 0 1 .4 1.2V17h-2.1a3 3 0 0 1-5.8 0H9.9a3 3 0 0 1-5.8 0H2V7a2 2 0 0 1 1-2Zm13 5v3h5l-1.5-2.3a1 1 0 0 0-.8-.4H16ZM7 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
              </svg>
              Free Shipping on Orders 500 EGP
            </span>
            <span className="flex items-center gap-[9px] whitespace-nowrap max-[1023px]:hidden">
              <svg
                aria-hidden="true"
                className="h-[15px] w-[15px] shrink-0 text-[#11a957]"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M20 7h-1.4A3.4 3.4 0 0 0 13 3.6L12 5l-1-1.4A3.4 3.4 0 0 0 5.4 7H4a2 2 0 0 0-2 2v2h9V9h2v2h9V9a2 2 0 0 0-2-2Zm-9 0H7a1.4 1.4 0 1 1 1.2-2.1L11 7Zm3 0 2.8-2.1A1.4 1.4 0 1 1 18 7h-4ZM3 13v7a1 1 0 0 0 1 1h7v-8H3Zm10 0v8h7a1 1 0 0 0 1-1v-7h-8Z" />
              </svg>
              New Arrivals Daily
            </span>
          </div>
          <div className="flex items-center gap-7 max-[1160px]:gap-[18px] max-[680px]:hidden">
            <a
              href="tel:+18001234567"
              className="flex items-center gap-[9px] whitespace-nowrap hover:text-[#0b9e4f] [&>svg]:h-[15px] [&>svg]:w-[15px] [&>svg]:shrink-0 [&>svg]:text-[#627084]"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.6 2.8 9.4 2a1.6 1.6 0 0 1 1.9 1l1.1 3a1.6 1.6 0 0 1-.5 1.8l-1.6 1.3a14.2 14.2 0 0 0 5.6 5.6l1.3-1.6a1.6 1.6 0 0 1 1.8-.5l3 1.1a1.6 1.6 0 0 1 1 1.9l-.8 2.8a2.2 2.2 0 0 1-2.2 1.6A17.3 17.3 0 0 1 3.8 5a2.2 2.2 0 0 1 1.6-2.2Z" />
              </svg>{" "}
              +1 (800) 123-4567
            </a>
            <a
              href="mailto:support@freshcart.com"
              className="flex items-center gap-[9px] whitespace-nowrap hover:text-[#0b9e4f] [&>svg]:h-[15px] [&>svg]:w-[15px] [&>svg]:shrink-0 [&>svg]:text-[#627084]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>{" "}
              support@freshcart.com
            </a>
            <span
              className="mx-px h-6 w-px bg-[#e5e9ee] max-[1160px]:hidden"
              aria-hidden="true"
            />
            <UserAccountMenu variant="top" />
          </div>
        </div>
      </div>

      <div className="border-b border-[#f0f2f4]">
        <div className="mx-auto flex min-h-[82px] w-[min(1710px,calc(100%-64px))] max-[1024px]:container items-center gap-[30px] max-[1420px]:gap-5 max-[1160px]:w-[calc(100%-40px)] max-[1160px]:gap-[15px_20px] max-[1023px]:min-h-15 max-[1023px]:w-[calc(100%-32px)] max-[1023px]:flex-nowrap max-[1023px]:gap-3 max-[1023px]:py-0 max-[680px]:w-[calc(100%-28px)]">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-[7px] whitespace-nowrap text-[30px] font-bold tracking-[-1.2px] text-[#243747] max-[1160px]:text-[26px] max-[680px]:text-[23px] max-[400px]:text-[21px]"
            aria-label="FreshCart home"
          >
            <CartIcon className="h-[34px] w-[34px] text-[#10a94e] stroke-[1.6] max-[680px]:h-[29px] max-[680px]:w-[29px] max-[400px]:h-[26px] max-[400px]:w-[26px]" />
            <span>FreshCart</span>
          </Link>

          <form
            action="/search"
            className="flex h-[52px] min-w-[170px] flex-[1_1_280px] items-center rounded-[28px] border border-[#e1e6ec] bg-white py-1 pr-[5px] pl-[23px] focus-within:border-[#11a957] focus-within:shadow-[0_0_0_3px_rgb(17_169_87_/_10%)] max-[1160px]:basis-[240px] max-[1023px]:hidden"
            role="search"
          >
            <label
              className="absolute -m-px h-px w-px overflow-hidden whitespace-nowrap border-0 p-0 [clip:rect(0,0,0,0)]"
              htmlFor="navbar-search"
            >
              Search products and brands
            </label>
            <input
              id="navbar-search"
              name="q"
              type="search"
              className="w-full min-w-0 border-0 bg-transparent font-[inherit] text-sm text-[#263548] outline-none placeholder:text-[#929baa] placeholder:opacity-100"
              placeholder="Search for products, brands and more..."
            />
            <button
              type="submit"
              className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full border-0 bg-[#10a957] text-white hover:bg-[#078e47] max-[680px]:h-[35px] max-[680px]:w-[35px] [&>svg]:h-[21px] [&>svg]:w-[21px] max-[680px]:[&>svg]:h-[18px] max-[680px]:[&>svg]:w-[18px]"
              aria-label="Search"
            >
              <SearchIcon />
            </button>
          </form>

          <nav
            className="flex shrink-0 items-center gap-7.25 whitespace-nowrap text-base text-[#17283c] [&>a:hover]:text-[#0b9e4f] max-[1420px]:gap-4.5 max-[1420px]:text-[15px] max-[1023px]:hidden"
            aria-label="Main navigation"
          >
            <Link href="/">Home</Link>
            <Link href="/shop">Shop</Link>
            <div className="group relative">
              <Link href="/categories" aria-haspopup="true" className="inline-flex items-center gap-1.75 hover:text-[#0b9e4f] [&>svg]:h-3.5 [&>svg]:w-3.5">
                Categories <ChevronDownIcon />
              </Link>
              <div className="absolute left-0 top-full z-30 hidden w-56 pt-3 group-hover:block group-focus-within:block">
                <div className="overflow-hidden rounded-xl border border-[#e8edf0] bg-white py-1 shadow-[0_10px_28px_rgb(20_36_56/16%)]">
                  {categoryMenuItems.map((item) => <Link key={item.label} href={item.href} className="block px-4 py-2.5 text-sm text-[#354255] transition-colors hover:bg-[#f0faf4] hover:text-[#0b9e4f]">{item.label}</Link>)}
                </div>
              </div>
            </div>
            <Link href="/brands">Brands</Link>
          </nav>

          <Link
            href="/support"
            className="ml-auto flex shrink-0 items-center gap-[11px] border-r border-[#e4e8ed] pr-5 max-[1420px]:pr-[14px] max-[1160px]:ml-auto max-[1160px]:pr-4 max-[1023px]:hidden"
          >
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[#edfaf2] text-[#0da34f] [&>svg]:h-[21px] [&>svg]:w-[21px]">
              <HeadsetIcon />
            </span>
            <span className="[&>small]:block [&>small]:whitespace-nowrap [&>small]:text-xs [&>small]:text-[#8792a1] [&>strong]:mt-[2px] [&>strong]:block [&>strong]:whitespace-nowrap [&>strong]:text-[13px] [&>strong]:text-[#28374b]">
              <small>Support</small>
              <strong>24/7 Help</strong>
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-[25px] max-[1420px]:gap-[17px] max-[1023px]:ml-auto max-[1023px]:gap-6 max-[680px]:gap-[13px] max-[400px]:gap-2">
            <NavbarCountLink href="/wishlist" label="Wishlist" kind="wishlist">
              <HeartIcon />
            </NavbarCountLink>
            <NavbarCountLink href="/cart" label="Shopping cart" kind="cart">
              <CartIcon />
            </NavbarCountLink>
            <UserAccountMenu variant="icon" />
            <div className="hidden max-[1023px]:block">
              <MobileNavigation />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
