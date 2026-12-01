import Link from "next/link";

const footerBenefits = [
  { title: "Free Shipping", text: "On orders over 500 EGP", icon: "▰" },
  { title: "Easy Returns", text: "30-day return policy", icon: "↩" },
  { title: "Secure Payment", text: "100% secure checkout", icon: "◇" },
  { title: "24/7 Support", text: "Always here to help", icon: "◉" },
];

const footerGroups = [
  { title: "Shop", links: [["All Products", "/shop"], ["Categories", "/categories"], ["Brands", "/brands"], ["Deals", "/shop"], ["Electronics", "/categories"], ["Women’s Fashion", "/categories"], ["Men’s Fashion", "/categories"]] },
  { title: "Account", links: [["My Account", "/signin"], ["Order History", "/signin"], ["Wishlist", "/wishlist"], ["Shopping Cart", "/cart"], ["Sign In", "/signin"], ["Create Account", "/signup"]] },
  { title: "Support", links: [["Contact Us", "/support"], ["Help Center", "/support"], ["Shipping Info", "/support"], ["Returns & Refunds", "/support"], ["Track Order", "/support"]] },
  { title: "Legal", links: [["Privacy Policy", "/support"], ["Terms of Service", "/support"], ["Cookie Policy", "/support"]] },
];

function CartMark() {
  return (
    <svg aria-hidden="true" className="h-6 w-6 text-[#10a94e]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 4h2l2.2 11.1a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 1.9-1.5L22 8H5" />
      <circle cx="8.5" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
    </svg>
  );
}

export default function Footer() {
  return (
    <>
      <section aria-label="FreshCart service benefits" className="bg-[#effbf4] py-5 sm:py-7">
        <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1600px] grid-cols-2 gap-4 sm:w-[calc(100%-48px)] lg:grid-cols-4">
          {footerBenefits.map((benefit, index) => (
            <div key={benefit.title} className="flex items-center gap-3 px-1 sm:gap-4 sm:px-3">
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-base font-bold ${index === 2 ? "bg-[#e3f5e9] text-[#0da957]" : "bg-white text-[#0da957]"}`} aria-hidden="true">{benefit.icon}</span>
              <span>
                <strong className="block text-[10px] font-semibold text-[#30443a] sm:text-xs">{benefit.title}</strong>
                <small className="mt-1 block text-[9px] text-[#819087] sm:text-[10px]">{benefit.text}</small>
              </span>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-[#101a2b] text-[#d6dce5]">
        <div className="mx-auto w-[calc(100%-32px)] max-w-[1600px] py-10 sm:w-[calc(100%-48px)] sm:py-12">
          <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-[2.2fr_repeat(4,minmax(0,1fr))] lg:gap-10">
            <div className="col-span-2 sm:col-span-3 lg:col-span-1">
              <Link href="/" className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-lg font-bold text-[#27384a]">
                <CartMark /> FreshCart
              </Link>
              <p className="mt-4 max-w-sm text-xs leading-6 text-[#8d99a9]">
                FreshCart is your one-stop destination for quality products. From fresh fruits to electronics, we bring you the best brands at competitive prices, delivered to your doorstep.
              </p>
              <div className="mt-4 flex flex-col gap-2 text-xs text-[#aab4c2]">
                <a href="tel:+18001234567" className="hover:text-white">☎&nbsp; +1 (800) 123-4567</a>
                <a href="mailto:support@freshcart.com" className="hover:text-white">✉&nbsp; support@freshcart.com</a>
                <span>⌖&nbsp; 123 Commerce Street, New York, NY 10001</span>
              </div>
              <div className="mt-5 flex gap-2" aria-label="Social links">
                {[
                  ["Facebook", "f"],
                  ["Instagram", "◎"],
                  ["X", "𝕏"],
                  ["YouTube", "▶"],
                ].map(([name, symbol]) => (
                  <span key={name} aria-label={name} className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-xs text-[#c4ccd7]">{symbol}</span>
                ))}
              </div>
            </div>

            {footerGroups.map((group) => (
              <nav key={group.title} aria-label={`${group.title} footer links`}>
                <h2 className="mb-4 text-sm font-semibold text-white">{group.title}</h2>
                <ul className="flex flex-col gap-3">
                  {group.links.map(([label, href]) => (
                    <li key={label}>
                      <Link href={href} className="text-xs text-[#aab4c2] transition-colors hover:text-white">{label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="mt-9 flex flex-col gap-3 border-t border-[#293345] pt-5 text-md text-[#738094] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 FreshCart. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
