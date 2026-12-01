import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/src/app/(home)/AllProducts/AllProducts.interface";
export default function CategoryBrowser({ categories }: { categories: Category[] }) {
  return (
    <section className="mx-auto w-[calc(100%-32px)] max-w-[1600px] pt-12 sm:w-[calc(100%-48px)] sm:pt-16 lg:pt-20">
      <div className="mb-5 flex items-center justify-between gap-4 sm:mb-7">
        <h2 className="flex items-center gap-2 text-lg font-bold text-[#18273a] sm:text-2xl">
          <span aria-hidden="true" className="h-6 w-1 rounded-full bg-[#11a957] sm:h-7" />
          Shop By <strong className="text-[#11a957]">Category</strong>
        </h2>
        <Link href="/categories" className="shrink-0 text-xs font-semibold text-[#0da957] hover:underline sm:text-sm">
          View All Categories <span aria-hidden="true">→</span>
        </Link>
      </div>
      {categories.length ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {categories.map((category) => (
            <Link
              href={`/categories?categoryName=${encodeURIComponent(category.name)}`}
              key={category._id}
              className="group flex min-h-32 flex-col items-center justify-center gap-2 rounded-xl border border-[#e7eaee] bg-white px-3 py-3 text-center text-xs font-medium text-[#435061] transition-all hover:-translate-y-0.5 hover:border-[#b7e5c8] hover:shadow-md sm:min-h-35.5 sm:text-sm"
            >
              <Image
                src={category.image}
                alt={category.name}
                width={104}
                height={92}
                className="h-19 w-19 object-cover transition-transform group-hover:scale-105 rounded-full"
              />
              <span className="text-[#435061] group-hover:text-[#10a957]">{category.name}</span>
            </Link>
          ))}
        </div>
      ) : (
        <p role="status" className="rounded-xl border border-[#e9edf0] bg-white px-5 py-12 text-center text-sm text-[#697586]">Categories are temporarily unavailable.</p>
      )}
    </section>
  );
}
