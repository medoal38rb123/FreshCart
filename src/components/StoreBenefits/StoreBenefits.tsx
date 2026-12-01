const benefits = [
  { icon: "🚚", title: "Free Shipping", detail: "On orders over 500 EGP", tone: "bg-[#eef5ff] text-[#3378df]" },
  { icon: "🛡", title: "Secure Payment", detail: "100% secure transactions", tone: "bg-[#e9faf1] text-[#12ad65]" },
  { icon: "↩", title: "Easy Returns", detail: "30-day return policy", tone: "bg-[#fff5e9] text-[#f18b3b]" },
  { icon: "◉", title: "24/7 Support", detail: "Dedicated support team", tone: "bg-[#f8efff] text-[#a64ce3]" },
];

export default function StoreBenefits() {
  return (
    <section aria-label="Shopping benefits" className="bg-[#f7f9fa] py-5 sm:py-7">
      <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1600px] grid-cols-2 gap-3 sm:w-[calc(100%-48px)] sm:gap-4 lg:grid-cols-4 lg:gap-5">
        {benefits.map((benefit) => (
          <div key={benefit.title} className="flex min-h-19 items-center gap-3 rounded-xl border border-[#e9edf0] bg-white px-3 py-3 shadow-[0_2px_6px_rgb(21_36_56/3%)] sm:gap-4 sm:px-5">
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-lg ${benefit.tone}`} aria-hidden="true">
              {benefit.icon}
            </span>
            <span className="min-w-0">
              <strong className="block text-xs font-bold text-[#263548] sm:text-sm">{benefit.title}</strong>
              <small className="mt-1 block text-[10px] text-[#84909e] sm:text-xs">{benefit.detail}</small>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
