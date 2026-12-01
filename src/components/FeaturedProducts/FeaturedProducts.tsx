
import { Daum } from "@/src/app/(home)/AllProducts/AllProducts.interface";
import { Eye } from "iconsax-reactjs";
import Image from "next/image";
import Link from "next/link";
import WishlistButton from "../WishlistButton/WishlistButton";
import CartButton from "../CartButton/CartButton";

function EyeIcon() {
  return (
    <Eye size="20" variant="Broken"/>
  );
}

export default async function FeaturedProducts({products, title = "Featured Products"}: {products:Daum[]; title?: string}) {
  return (
    <section className="mx-auto w-[calc(100%-32px)] max-w-[1600px] pt-16 sm:w-[calc(100%-48px)] sm:pt-20 lg:pt-24 container">
      <div className="mb-5 flex items-center justify-between gap-4 sm:mb-7">
        <h2 className="flex items-center gap-2 text-lg font-bold text-[#18273a] sm:text-2xl">
          <span aria-hidden="true" className="h-6 w-1 rounded-full bg-[#11a957] sm:h-7" />
          {title}
        </h2>
        <Link href="/shop" className="text-xs font-semibold text-[#0da957] hover:underline sm:text-sm">
          View All <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 xl:gap-5">
        {products.map((e) => (
          <article key={e._id} className="group relative overflow-hidden rounded-xl border border-[#e6e9ed] bg-white shadow-[0_2px_7px_rgb(20_36_56/3%)] transition-shadow hover:shadow-lg">
            <div className="relative aspect-[1.05/1] bg-white p-2 sm:aspect-[1.08/1] sm:p-3">
              <Image
                src={e.imageCover}
                alt={e.title}
                fill
                sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, (max-width: 1280px) 23vw, 18vw"
                className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <WishlistButton product={e} className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/95 text-[#687587] shadow-sm transition-colors hover:text-[#f04a5b] disabled:cursor-wait disabled:opacity-60" />
              <Link href={`/ProductDetails/${e._id}`} aria-label={`View ${e.title} details`} className="absolute right-2 top-12 grid h-8 w-8 place-items-center rounded-full bg-white/95 text-[#687587] shadow-sm transition-colors hover:text-[#10AE58]">
                <EyeIcon />
              </Link>
            </div>

            <div className="px-3 pb-3 pt-1 sm:px-4 sm:pb-4">
              <h3 className="mt-1 text-[11px] font-medium leading-snug text-[#29384a] sm:text-xs">
                {e.category.name}
              </h3>
              <h2 className=" text-[11px] font-medium leading-snug text-[#29384a] sm:text-xs">
                {e.title}
              </h2>
              <div className="mt-1 flex items-center gap-1 text-[11px] leading-5 text-[#ffa800]">
                <span aria-hidden="true">★★★★★</span>
                <small className="text-[9px] text-[#8a929c]">{e.ratingsAverage} <span>({e.ratingsQuantity})</span></small>
              </div>
              <div className="mt-2 flex min-h-8 items-center gap-2 text-[11px] sm:text-xs">
                <strong className="font-bold">{e.price} EGP</strong>
                <CartButton product={e} className="ml-auto grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#10ae58] text-xl leading-none text-white transition-colors hover:bg-[#078e47] disabled:cursor-wait disabled:opacity-60 [&>svg]:h-5 [&>svg]:w-5" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
