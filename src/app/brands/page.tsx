import Image from "next/image";
import Link from "next/link";
import { getBrands, type BrandRecord } from "./brands.api";

function BrandsIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6"><path d="M3 7a2 2 0 0 1 2-2h10.2a2 2 0 0 1 1.4.6l4.8 4.8a2 2 0 0 1 0 2.8l-6.8 6.8a2 2 0 0 1-2.8 0l-8.2-8.2A2 2 0 0 1 3 10.4V7Zm5 1.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Z" /></svg>;
}

function BrandCard({ brand }: { brand: BrandRecord }) {
  return (
    <Link href={`/brands/${brand._id}`} className="group rounded-xl border border-[#ececf1] bg-white p-3 shadow-[0_2px_5px_rgb(30_24_50/5%)] transition-all hover:-translate-y-0.5 hover:border-[#d9c5ff] hover:shadow-[0_8px_20px_rgb(106_50_190/12%)]">
      <span className="relative flex aspect-square items-center justify-center overflow-hidden rounded-lg bg-[#f7f7f9] p-3">
        {brand.image ? <Image src={brand.image} alt={brand.name} fill sizes="(max-width: 640px) 45vw, (max-width: 1024px) 28vw, 16vw" className="object-contain p-3 transition-transform duration-300 group-hover:scale-105" /> : <span className="px-2 text-center text-xl font-bold text-[#263548]">{brand.name}</span>}
      </span>
      <span className="mt-2 block truncate text-center text-xs font-medium text-[#263548]">{brand.name}</span>
    </Link>
  );
}

export default async function BrandsPage() {
  let brands: BrandRecord[] = [];
  let failed = false;
  try {
    brands = await getBrands();
  } catch {
    failed = true;
  }

  return <>
    <section className="bg-linear-to-r from-[#812cff] to-[#ad64ff] text-white">
      <div className="mx-auto w-[calc(100%-32px)] max-w-360 py-8 sm:w-[calc(100%-48px)] sm:py-10">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs text-white/80 sm:text-sm"><Link href="/" className="hover:text-white">Home</Link><span aria-hidden="true">/</span><span>Brands</span></nav>
        <div className="flex items-center gap-4"><span className="grid h-16 w-16 place-items-center rounded-2xl bg-white/20 shadow-sm"><BrandsIcon /></span><div><h1 className="text-3xl font-bold sm:text-4xl">Top Brands</h1><p className="mt-1 text-sm text-white/85 sm:text-base">Shop from your favorite brands</p></div></div>
      </div>
    </section>
    <section className="mx-auto min-h-[55vh] w-[calc(100%-32px)] max-w-360 py-7 sm:w-[calc(100%-48px)] sm:py-8">
      {brands.length ? <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-6 xl:gap-4">{brands.map((brand) => <BrandCard key={brand._id} brand={brand} />)}</div> : <div className="rounded-xl border border-[#ececf1] bg-white px-5 py-12 text-center"><p className="font-semibold text-[#263548]">{failed ? "Brands are temporarily unavailable." : "No brands found."}</p><p className="mt-1 text-sm text-[#84909e]">Please try again shortly.</p></div>}
    </section>
  </>;
}
