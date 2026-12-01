import Link from "next/link";

export default function NewsletterSection() {
  return (
    <section className="mx-auto mb-14 mt-16 w-[calc(100%-32px)] max-w-[1600px] sm:mb-20 sm:mt-24 sm:w-[calc(100%-48px)]">
      <div className="grid min-h-[360px] grid-cols-1 items-center gap-7 rounded-[28px] bg-gradient-to-br from-[#effff8] to-[#e8f8f1] p-5 shadow-[0_12px_45px_rgb(6_138_62_/_8%)] sm:gap-9 sm:rounded-[36px] sm:p-8 lg:min-h-[420px] lg:grid-cols-[1.5fr_0.9fr] lg:gap-12 lg:p-12">
        <div>
          <span className="inline-flex flex-col rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#00a978] shadow-sm">
            NEWSLETTER
            <small className="mt-1 text-[10px] font-normal text-[#84918f]">50,000+ subscribers</small>
          </span>
          <h2 className="mt-5 text-2xl font-bold leading-tight text-[#18273a] sm:text-3xl">
            Get the Freshest Updates <strong className="text-[#08b57a]">Delivered Free</strong>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[#74817f]">
            Weekly recipes, seasonal offers &amp; exclusive member perks.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Fresh Picks Weekly", "Free Delivery Deals", "Members-Only Deals"].map((item) => (
              <span key={item} className="rounded-full bg-white px-3 py-2 text-[10px] font-medium text-[#53635f] shadow-sm sm:text-xs">{item}</span>
            ))}
          </div>
          <div role="group" aria-label="Newsletter subscription" className="mt-6 flex min-h-12 overflow-hidden rounded-xl border border-[#dce8e4] bg-white p-1">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input id="newsletter-email" type="email" placeholder="your@email.com" className="min-w-0 flex-1 bg-transparent px-3 text-sm text-[#263548] outline-none placeholder:text-[#9ba5a0]" />
            <button type="button" className="shrink-0 rounded-lg bg-[#06b77a] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#059965] sm:px-5 sm:text-sm">Subscribe →</button>
          </div>
          <small className="mt-3 block text-[10px] text-[#87928e]">No spam, just fresh deals. Unsubscribe anytime.</small>
        </div>

        <aside className="rounded-3xl bg-gradient-to-br from-[#0d1828] to-[#1b2b39] p-6 text-white shadow-lg sm:p-8">
          <span className="inline-flex rounded-full bg-[#058957]/30 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-[#4de4ab]">✦ Mobile App</span>
          <h3 className="mt-5 text-xl font-bold">Shop Faster on Our App</h3>
          <p className="mt-2 text-xs leading-5 text-[#aab4c1]">Get app-exclusive deals &amp; 5% off your first order.</p>
          <div className="mt-5 grid gap-2">
            <Link href="/shop" className="flex flex-col rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold hover:bg-white/15">
              <small className="text-[9px] font-normal text-[#aab4c1]">Download on the</small> App Store
            </Link>
            <Link href="/shop" className="flex flex-col rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold hover:bg-white/15">
              <small className="text-[9px] font-normal text-[#aab4c1]">Get it on</small> Google Play
            </Link>
          </div>
          <p className="mt-5 text-xs text-[#f6c84c]">★★★★★ <span className="text-[#aab4c1]">4.9 • 1.2K+ downloads</span></p>
        </aside>
      </div>
    </section>
  );
}
