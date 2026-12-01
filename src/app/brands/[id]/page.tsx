import Link from "next/link";
import { notFound } from "next/navigation";
import FeaturedProducts from "../../../components/FeaturedProducts/FeaturedProducts";
import { getBrandWithProducts } from "../brands.api";

function BrandsIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6"><path d="M3 7a2 2 0 0 1 2-2h10.2a2 2 0 0 1 1.4.6l4.8 4.8a2 2 0 0 1 0 2.8l-6.8 6.8a2 2 0 0 1-2.8 0l-8.2-8.2A2 2 0 0 1 3 10.4V7Zm5 1.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Z" /></svg>;
}

export default async function BrandProductsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let result;
  try {
    result = await getBrandWithProducts(id);
  } catch {
    notFound();
  }
  if (!result) notFound();

  return <>
    <section className="bg-linear-to-r from-[#812cff] to-[#ad64ff] text-white">
      <div className="mx-auto w-[calc(100%-32px)] max-w-360 py-8 sm:w-[calc(100%-48px)] sm:py-10">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs text-white/80 sm:text-sm"><Link href="/" className="hover:text-white">Home</Link><span aria-hidden="true">/</span><Link href="/brands" className="hover:text-white">Brands</Link><span aria-hidden="true">/</span><span>{result.brand.name}</span></nav>
        <div className="flex items-center gap-4"><span className="grid h-16 w-16 place-items-center rounded-2xl bg-white/20 shadow-sm"><BrandsIcon /></span><div><h1 className="text-3xl font-bold sm:text-4xl">{result.brand.name}</h1><p className="mt-1 text-sm text-white/85 sm:text-base">Products from {result.brand.name}</p></div></div>
      </div>
    </section>
    {result.products.length ? <FeaturedProducts products={result.products} title={`${result.brand.name} Products`} /> : <section className="mx-auto min-h-[40vh] w-[calc(100%-32px)] max-w-360 py-12 text-center sm:w-[calc(100%-48px)]"><div className="rounded-xl border border-[#ececf1] bg-white px-5 py-12"><h2 className="text-lg font-bold text-[#263548]">No Products Found</h2><p className="mt-2 text-sm text-[#84909e]">There are no products available from {result.brand.name} right now.</p><Link href="/shop" className="mt-5 inline-flex h-11 items-center rounded-lg bg-[#10a957] px-5 text-sm font-semibold text-white hover:bg-[#078e47]">View All Products</Link></div></section>}
  </>;
}
