import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import WishlistButton from "../../../../components/WishlistButton/WishlistButton";
import ProductCartControls from "../../../../components/ProductCartControls/ProductCartControls";
import ProductImageGallery from "../../../../components/ProductImageGallery/ProductImageGallery";
import ProductInfoTabs from "../../../../components/ProductInfoTabs/ProductInfoTabs";
import RelatedProductsCarousel from "../../../../components/RelatedProductsCarousel/RelatedProductsCarousel";
import CatalogSkeleton from "../../../../components/CatalogSkeleton/CatalogSkeleton";
import type { Daum } from "../../AllProducts/AllProducts.interface";
import { getCategoryProducts } from "../../../categories/categories.api";
import { getAllProducts, getProductReviews } from "../ProductDetails.api";

function formatPrice(price: number) {
  return `${price.toLocaleString("en-EG")} EGP`;
}

async function ProductDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let product;

  try {
    product = await getAllProducts(id);
  } catch {
    notFound();
  }

  if (!product?._id) notFound();

  const [reviewsResult, relatedResult] = await Promise.allSettled([
    getProductReviews(id),
    getCategoryProducts(product.category._id),
  ]);
  const reviews = reviewsResult.status === "fulfilled" ? reviewsResult.value : [];
  const relatedProducts: Daum[] = relatedResult.status === "fulfilled"
    ? relatedResult.value.filter((candidate) => candidate._id !== product._id && candidate.category?._id === product.category._id).slice(0, 10)
    : [];

  return (
    <div className="mx-auto w-[calc(100%-32px)] max-w-360 pb-16 sm:w-[calc(100%-48px)]">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#7b8794] sm:mb-8 sm:text-sm">
        <Link href="/" className="transition-colors hover:text-[#10ae58]">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/shop" className="transition-colors hover:text-[#10ae58]">Shop</Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#243247]">{product.title}</span>
      </nav>

      <section className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <ProductImageGallery title={product.title} imageCover={product.imageCover} images={product.images ?? []} />

        <div className="flex flex-col">
          <div className="mb-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-[#eaf8f0] px-3 py-1 text-xs font-semibold text-[#0a9b4e]">{product.category.name}</span>
            <span className="rounded-full bg-[#f1f3f5] px-3 py-1 text-xs font-medium text-[#566273]">{product.brand.name}</span>
          </div>
          <h1 className="text-2xl font-bold leading-tight text-[#18273a] sm:text-3xl">{product.title}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-[#ffa800]" aria-label={`${product.ratingsAverage} out of 5 stars`}>★★★★★</span>
            <span className="font-semibold text-[#29384a]">{product.ratingsAverage.toFixed(1)}</span>
            <span className="text-[#8a929c]">({product.ratingsQuantity} reviews)</span>
          </div>
          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-[#10a957]">{formatPrice(product.price)}</span>
          </div>
          <p className={`mt-3 text-sm font-semibold ${product.quantity > 0 ? "text-[#109b50]" : "text-[#d74747]"}`}>
            {product.quantity > 0 ? `In Stock (${product.quantity} available)` : "Currently unavailable"}
          </p>
          <p className="mt-5 border-t border-[#edf0f2] pt-5 text-sm leading-7 text-[#697586]">{product.description}</p>

          <ProductCartControls product={{ _id: product._id, title: product.title, price: product.price, quantity: product.quantity, imageCover: product.imageCover, category: product.category }} />

          <div className="mt-4 flex gap-5 text-sm text-[#687587]">
            <WishlistButton product={{ _id: product._id, title: product.title, price: product.price, quantity: product.quantity, imageCover: product.imageCover, category: product.category }} showLabel className="inline-flex items-center gap-1.5 text-[#687587] transition-colors hover:text-[#f04a5b] disabled:cursor-wait disabled:opacity-60 [&>svg]:h-4 [&>svg]:w-4" />
            <button type="button" className="transition-colors hover:text-[#10ae58]">↗ Share</button>
          </div>
        </div>
      </section>

      <ProductInfoTabs productId={product._id} description={product.description} category={product.category.name} brand={product.brand.name} inStock={product.quantity > 0} reviews={reviews} fallbackAverage={product.ratingsAverage} fallbackCount={product.ratingsQuantity} />
      <RelatedProductsCarousel products={relatedProducts} />
    </div>
  );
}
export default function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<CatalogSkeleton variant="product-detail" />}>
      <ProductDetailsContent params={params} />
    </Suspense>
  );
}
