"use client";

import { ArrowLeft2, ArrowRight2, Eye, Refresh } from "iconsax-reactjs";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { Daum } from "../../app/(home)/AllProducts/AllProducts.interface";
import CartButton from "../CartButton/CartButton";
import WishlistButton from "../WishlistButton/WishlistButton";

function priceLabel(price: number) { return `${price.toLocaleString("en-EG")} EGP`; }

export default function RelatedProductsCarousel({ products }: { products: Daum[] }) {
  const carouselRef = useRef<HTMLDivElement>(null);
  if (!products.length) return null;

  function scroll(direction: -1 | 1) {
    const card = carouselRef.current?.querySelector<HTMLElement>("[data-carousel-card]");
    carouselRef.current?.scrollBy({ left: direction * ((card?.offsetWidth ?? 280) + 16), behavior: "smooth" });
  }

  return (
    <section className="mx-auto mt-16 w-full max-w-360 sm:mt-20" aria-labelledby="related-products-heading">
      <div className="mb-5 flex items-center justify-between gap-4 sm:mb-7">
        <h2 id="related-products-heading" className="flex items-center gap-3 text-lg font-bold text-[#18273a] sm:text-2xl"><span aria-hidden="true" className="h-7 w-1 rounded-full bg-[#11a957]" />You May Also <span className="text-[#10a957]">Like</span></h2>
        <div className="flex gap-2">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous related products" className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-[#536174] transition hover:bg-green-100 hover:text-[#10a957]"><ArrowLeft2 size={20} /></button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next related products" className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-[#536174] transition hover:bg-green-100 hover:text-[#10a957]"><ArrowRight2 size={20} /></button>
        </div>
      </div>

      <div ref={carouselRef} className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {products.slice(0, 10).map((product) => {
          const discounted = Boolean(product.priceAfterDiscount && product.priceAfterDiscount < product.price);
          const discount = discounted ? Math.round((1 - product.priceAfterDiscount! / product.price) * 100) : 0;
          return <article key={product._id} data-carousel-card className="group relative w-[78%] shrink-0 snap-start overflow-hidden rounded-xl border border-[#e6e9ed] bg-white sm:w-[46%] md:w-[31%] lg:w-[23%] xl:w-[19%]">
            <div className="relative aspect-square bg-white">
              <Link href={`/ProductDetails/${product._id}`} aria-label={`View ${product.title}`} className="absolute inset-0"><Image src={product.imageCover} alt={product.title} fill sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 300px" className="object-contain p-4 transition-transform duration-300 group-hover:scale-[1.03]" /></Link>
              {discounted && <span className="absolute left-3 top-3 rounded-md bg-[#f4434b] px-2 py-1 text-xs font-bold text-white">-{discount}%</span>}
              <div className="absolute right-3 top-3 flex flex-col gap-2">
                <WishlistButton product={product} className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#536174] shadow-sm hover:text-[#f04a5b] [&>svg]:h-4 [&>svg]:w-4" />
                <button type="button" aria-label={`Compare ${product.title}`} className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#536174] shadow-sm hover:text-[#10a957]"><Refresh size={18} /></button>
                <Link href={`/ProductDetails/${product._id}`} aria-label={`View ${product.title} details`} className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#536174] shadow-sm hover:text-[#10a957]"><Eye size={18} /></Link>
              </div>
            </div>
            <div className="px-3 pb-4 pt-1 sm:px-4">
              <p className="truncate text-xs text-[#8a929c]">{product.category.name}</p>
              <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-medium leading-5 text-[#29384a]">{product.title}</h3>
              <div className="mt-1 flex items-center gap-1 text-sm text-amber-400" aria-label={`${product.ratingsAverage.toFixed(1)} out of 5 stars`}><span aria-hidden="true">★★★★★</span><span className="text-xs text-[#8a929c]">{product.ratingsAverage.toFixed(1)} ({product.ratingsQuantity})</span></div>
              <div className="mt-3 flex min-h-9 items-center gap-2"><strong className={`text-sm font-bold ${discounted ? "text-[#10a957]" : "text-[#18273a]"}`}>{priceLabel(discounted ? product.priceAfterDiscount! : product.price)}</strong>{discounted && <del className="text-xs text-[#8a929c]">{priceLabel(product.price)}</del>}<CartButton product={product} className="ml-auto grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#10a957] text-white hover:bg-[#078e47] disabled:opacity-60 [&>svg]:h-5 [&>svg]:w-5" /></div>
            </div>
          </article>;
        })}
      </div>
    </section>
  );
}
