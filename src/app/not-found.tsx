import Link from "next/link";
import { Apple, Category, Home, Milk, ShoppingCart } from "iconsax-reactjs";
import NotFoundBackButton from "../components/NotFoundBackButton/NotFoundBackButton";
import { getCategories } from "./categories/categories.api";
import type { Category as ProductCategory } from "./(home)/AllProducts/AllProducts.interface";

export default async function NotFound() {
  let categories: ProductCategory[] = [];
  try {
    categories = await getCategories();
  } catch {
    // Keep the not-found page useful when category data is unavailable.
  }

  return (
    <main className="relative isolate flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,_#f3fff7_0%,_#ffffff_56%,_#f8fafb_100%)] px-5 py-14 text-center sm:px-8">
      <Apple aria-hidden="true" size={22} variant="Bold" className="absolute left-[9%] top-[13%] rotate-12 text-green-200" />
      <Milk aria-hidden="true" size={20} variant="Bold" className="absolute right-[11%] top-[24%] -rotate-12 text-green-200" />
      <Apple aria-hidden="true" size={24} variant="Bold" className="absolute bottom-[26%] left-[14%] -rotate-12 text-green-200" />
      <Milk aria-hidden="true" size={18} variant="Bold" className="absolute bottom-[35%] right-[17%] rotate-12 text-green-200" />

      <div className="relative mb-8 mt-5 grid h-40 w-56 place-items-center rounded-3xl border border-green-50 bg-white/80 shadow-[0_18px_40px_rgb(16_169_87/10%)] sm:h-44 sm:w-60">
        <ShoppingCart size={86} variant="Bold" className="text-green-400" />
        <span className="absolute -right-5 -top-5 grid h-22 w-22 place-items-center rounded-full border-[6px] border-white bg-gradient-to-br from-green-500 to-green-600 text-2xl font-extrabold text-white shadow-[0_8px_18px_rgb(16_169_87/35%)]">404</span>
      </div>
      <div aria-hidden="true" className="mb-7 flex items-center gap-3 text-green-400"><span className="h-2.5 w-2.5 rounded-full bg-current" /><span className="h-3 w-8 rounded-b-full border-b-2 border-current" /><span className="h-2.5 w-2.5 rounded-full bg-current" /></div>

      <h1 className="text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">Oops! Nothing Here</h1>
      <p className="mt-4 max-w-lg text-base leading-7 text-[#697586]">Looks like this page went out of stock! Don&apos;t worry,<br className="hidden sm:block" /> there&apos;s plenty more fresh content to explore.</p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/" className="inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-[#10a957] px-7 font-bold text-white shadow-[0_0_20px_rgb(16_169_87/38%)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#078e47] hover:shadow-[0_0_30px_rgb(16_169_87/55%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10a957]"><Home size={19} variant="Bold" />Go to Homepage</Link>
        <NotFoundBackButton />
      </div>

      <section aria-labelledby="popular-destinations" className="mt-10 w-full max-w-xl rounded-3xl border border-slate-100 bg-white/90 p-5 shadow-[0_2px_8px_rgb(20_36_56/7%)] sm:p-6">
        <h2 id="popular-destinations" className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#84909e]">Popular Destinations</h2>
        <div className="flex flex-wrap justify-center gap-2.5">
          <Link href="/shop" className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-green-50 px-4 text-sm font-semibold text-green-700 transition-colors hover:bg-green-100"><ShoppingCart size={16} />All Products</Link>
          <Link href="/categories" className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-slate-100 px-4 text-sm font-semibold text-[#354255] transition-colors hover:bg-green-50 hover:text-green-700"><Category size={16} />Categories</Link>
          {categories.slice(0, 5).map((category) => <Link key={category._id} href={`/categories?categoryName=${encodeURIComponent(category.name)}`} className="inline-flex min-h-10 items-center rounded-xl bg-slate-100 px-4 text-sm font-semibold text-[#354255] transition-colors hover:bg-green-50 hover:text-green-700">{category.name}</Link>)}
          <Link href="/support" className="inline-flex min-h-10 items-center rounded-xl bg-slate-100 px-4 text-sm font-semibold text-[#354255] transition-colors hover:bg-green-50 hover:text-green-700">Contact Us</Link>
        </div>
      </section>
    </main>
  );
}
