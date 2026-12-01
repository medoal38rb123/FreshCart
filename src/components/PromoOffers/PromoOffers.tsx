import Link from "next/link";

const offers = [
  {
    eyebrow: "🔥 Deal of the Day",
    title: "Fresh Organic Fruits",
    description: "Get up to 40% off on selected organic fruits",
    discount: "40% OFF",
    code: "Use code: ORGANIC40",
    theme: "from-[#00b77a] to-[#078453]",
  },
  {
    eyebrow: "✦ New Arrival",
    title: "Exotic Vegetables",
    description: "Discover our latest collection of premium vegetables",
    discount: "25% OFF",
    code: "Use code: FRESH25",
    theme: "from-[#ff781d] to-[#ff3456]",
  },
];

export default function PromoOffers() {
  return (
    <section className="mx-auto mt-12 grid w-[calc(100%-32px)] max-w-[1600px] grid-cols-1 gap-4 sm:mt-16 sm:w-[calc(100%-48px)] sm:grid-cols-2 sm:gap-5 lg:mt-20">
      {offers.map((offer) => (
        <article key={offer.title} className={`relative isolate min-h-55 overflow-hidden rounded-2xl bg-linear-to-br ${offer.theme} p-6 text-white sm:min-h-62.5 sm:p-8`}>
          <div aria-hidden="true" className="absolute -right-12 -top-20 -z-10 h-64 w-64 rounded-full bg-white/10" />
          <span className="inline-flex rounded-full bg-white/20 px-3 py-1.5 text-[10px] font-semibold sm:text-xs">{offer.eyebrow}</span>
          <h2 className="mt-4 text-xl font-bold sm:text-2xl">{offer.title}</h2>
          <p className="mt-1 max-w-sm text-xs text-white/90 sm:text-sm">{offer.description}</p>
          <div className="mt-4 flex items-center gap-3">
            <strong className="text-2xl font-extrabold sm:text-3xl">{offer.discount}</strong>
            <small className="text-[10px] text-white/90 sm:text-xs">{offer.code}</small>
          </div>
          <Link href="/shop" className="mt-4 inline-flex rounded-full bg-white px-4 py-2 text-xs font-bold text-[#078b57] transition-colors hover:bg-white/90">
            Explore Now <span aria-hidden="true" className="ml-2">→</span>
          </Link>
        </article>
      ))}
    </section>
  );
}
