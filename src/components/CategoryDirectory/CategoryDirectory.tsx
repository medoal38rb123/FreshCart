import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/src/app/(home)/AllProducts/AllProducts.interface";
export default function CategoryDirectory({ categories }: { categories: Category[] }) {
  return (
    <>
      <section className="bg-linear-to-r from-[#10a94f] to-[#37d978] text-white">
        <div className="mx-auto w-[calc(100%-32px)] max-w-360 py-8 sm:w-[calc(100%-48px)] sm:py-10">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs text-white/80 sm:text-sm"><Link href="/" className="hover:text-white">Home</Link><span aria-hidden="true">/</span><span>Categories</span></nav>
          <div className="flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/20 shadow-sm" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7"><path d="m12 2 10 5-10 5L2 7l10-5Zm-8 9 8 4 8-4 2 1-10 5-10-5 2-1Zm0 5 8 4 8-4 2 1-10 5L2 17l2-1Z" /></svg></span>
            <div><h1 className="text-3xl font-bold sm:text-4xl">All Categories</h1><p className="mt-1 text-sm text-white/85 sm:text-base">Browse our wide range of product categories</p></div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-[calc(100%-32px)] max-w-360 py-8 sm:w-[calc(100%-48px)] sm:py-10">
        {categories.length ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 xl:gap-5">
            {categories.map((category) => (
              <Link key={category._id} href={`/categories?categoryName=${encodeURIComponent(category.name)}`} className="group flex min-h-55 flex-col items-center rounded-2xl border border-[#e9edf0] bg-white p-4 text-center shadow-[0_2px_6px_rgb(20_36_56/4%)] transition-all hover:-translate-y-1 hover:border-[#c7ead4] hover:shadow-lg sm:min-h-67.5 sm:p-5">
                <Image src={category.image} alt={category.name} width={240} height={210} sizes="(max-width: 640px) 40vw, (max-width: 1280px) 25vw, 220px" className="h-36.25 w-full rounded-xl object-contain transition-transform group-hover:scale-[1.03] sm:h-47.5" />
                <span className="mt-3 text-sm font-semibold text-[#18273a] group-hover:text-[#10a957] sm:text-base">{category.name}</span>
              </Link>
            ))}
          </div>
        ) : (
          <p role="status" className="rounded-xl border border-[#e9edf0] bg-white px-5 py-12 text-center text-sm text-[#697586]">Categories are temporarily unavailable. Please try again later.</p>
        )}
      </section>
    </>
  );
}
