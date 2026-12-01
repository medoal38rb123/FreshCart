import { Eye, Refresh } from "iconsax-reactjs";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Daum } from "@/src/app/(home)/AllProducts/AllProducts.interface";
import WishlistButton from "../WishlistButton/WishlistButton";
import CartButton from "../CartButton/CartButton";

function priceLabel(price: number) {
  return `${price.toLocaleString("en-EG")} EGP`;
}

export default function ShopProductGrid({
  products,
  title = "All Products",
  description = "Explore our complete product collection",
  emptyMessage = "Products are temporarily unavailable. Please try again shortly.",
  emptyActionLabel,
  emptyActionHref = "/shop",
  beforeProducts,
}: {
  products: Daum[];
  title?: string;
  description?: string;
  emptyMessage?: string;
  emptyActionLabel?: string;
  emptyActionHref?: string;
  beforeProducts?: ReactNode;
}) {
  return (
    <>
      <section className="bg-linear-to-r from-[#10aa52] to-[#35d778] text-white">
        <div className="mx-auto w-[calc(100%-32px)] max-w-[1600px] py-8 sm:w-[calc(100%-48px)] sm:py-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex items-center gap-2 text-xs text-white/80"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span>{title}</span>
          </nav>
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="grid h-12 w-12 place-items-center rounded-xl bg-white/20 text-2xl"
            >
              ▦
            </span>
            <div>
              <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
              <p className="mt-1 text-sm text-white/85">{description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto min-h-[50vh] w-[calc(100%-32px)] max-w-[1600px] py-7 sm:w-[calc(100%-48px)] sm:py-9">
        {beforeProducts}
        <p className="mb-4 text-xs text-[#7b8794]">
          Showing {products.length} products
        </p>
        {products.length ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5 xl:gap-5">
            {products.map((product) => {
              const hasDiscount = Boolean(
                product.priceAfterDiscount &&
                product.priceAfterDiscount < product.price,
              );
              const discount = hasDiscount
                ? Math.round(
                    (1 - product.priceAfterDiscount! / product.price) * 100,
                  )
                : 0;

              return (
                <article
                  key={product._id}
                  className="group relative overflow-hidden rounded-lg border border-[#e6e9ed] bg-white shadow-[0_2px_7px_rgb(20_36_56/3%)] transition-shadow hover:shadow-lg"
                >
                  <div className="relative aspect-square bg-white">
                    <Link
                      href={`/ProductDetails/${product._id}`}
                      aria-label={`View ${product.title}`}
                      className="absolute inset-0"
                    >
                      <Image
                        src={product.imageCover}
                        alt={product.title}
                        fill
                        sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, (max-width: 1280px) 23vw, 18vw"
                        className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03] sm:p-3"
                      />
                    </Link>
                    {hasDiscount && (
                      <span className="absolute left-1 top-1 rounded-sm bg-[#f4434b] px-1.5 py-1 text-[9px] font-bold text-white">
                        -{discount}%
                      </span>
                    )}
                    <div className="absolute right-1.5 top-1.5 flex flex-col gap-1.5 sm:right-2 sm:top-2">
                      <WishlistButton
                        product={product}
                        className="grid h-7 w-7 place-items-center rounded-full bg-white/95 text-[#748092] shadow-sm transition-colors hover:text-[#f04a5b] disabled:cursor-wait disabled:opacity-60 [&>svg]:h-4 [&>svg]:w-4"
                      />
                      <button
                        type="button"
                        aria-label={`Compare ${product.title}`}
                        className="grid h-7 w-7 place-items-center rounded-full bg-white/95 text-[#748092] shadow-sm transition-colors hover:text-[#10ae58]"
                      >
                        <Refresh size="15" />
                      </button>
                      <Link
                        href={`/ProductDetails/${product._id}`}
                        aria-label={`View ${product.title} details`}
                        className="grid h-7 w-7 place-items-center rounded-full bg-white/95 text-[#748092] shadow-sm transition-colors hover:text-[#10ae58]"
                      >
                        <Eye size="16" variant="Broken" />
                      </Link>
                    </div>
                  </div>

                  <div className="px-2.5 pb-3 pt-1 sm:px-3 sm:pb-3.5">
                    <p className="truncate text-[9px] text-[#8a929c] sm:text-[10px]">
                      {product.category.name}
                    </p>
                    <h2 className="mt-0.5 line-clamp-2 min-h-8 text-[10px] font-medium leading-4 text-[#29384a] sm:text-xs">
                      {product.title}
                    </h2>
                    <div
                      className="mt-1 flex items-center gap-1 text-[10px] leading-4 text-[#ffa800]"
                      aria-label={`${product.ratingsAverage} out of 5 stars`}
                    >
                      <span aria-hidden="true">★★★★★</span>
                      <span className="text-[9px] text-[#8a929c]">
                        {product.ratingsAverage.toFixed(1)} (
                        {product.ratingsQuantity})
                      </span>
                    </div>
                    <div className="mt-2 flex min-h-8 items-center gap-1.5 text-[10px] sm:text-xs">
                      <div className="min-w-0">
                        <strong
                          className={`font-bold ${hasDiscount ? "text-[#10a957]" : "text-[#18273a]"}`}
                        >
                          {priceLabel(
                            hasDiscount
                              ? product.priceAfterDiscount!
                              : product.price,
                          )}
                        </strong>
                        {hasDiscount && (
                          <del className="ml-1 text-[9px] text-[#9aa2ad]">
                            {priceLabel(product.price)}
                          </del>
                        )}
                      </div>
                      <CartButton
                        product={product}
                        className="ml-auto grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#10ae58] text-white transition-colors hover:bg-[#078e47] disabled:cursor-wait disabled:opacity-60 [&>svg]:h-5 [&>svg]:w-5"
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-lg border border-[#e6e9ed] bg-white px-5 py-10 text-center">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-5">
              <svg
                data-prefix="fas"
                data-icon="box-open"
                className="svg-inline--fa fa-box-open text-sm text-gray-400 w-10 h-10"
                role="img"
                viewBox="0 0 640 512"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M560.3 237.2c10.4 11.8 28.3 14.4 41.8 5.5 14.7-9.8 18.7-29.7 8.9-44.4l-48-72c-2.8-4.2-6.6-7.7-11.1-10.2L351.4 4.7c-19.3-10.7-42.8-10.7-62.2 0L88.8 116c-5.4 3-9.7 7.4-12.6 12.8L27.7 218.7c-12.6 23.4-3.8 52.5 19.6 65.1l33 17.7 0 53.3c0 23 12.4 44.3 32.4 55.7l176 99.7c19.6 11.1 43.5 11.1 63.1 0l176-99.7c20.1-11.4 32.4-32.6 32.4-55.7l0-117.5zm-240-9.8L170.2 144 320.3 60.6 470.4 144 320.3 227.4zm-41.5 50.2l-21.3 46.2-165.8-88.8 25.4-47.2 161.7 89.8z"
                ></path>
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">No Products Found</h3>
            <p className="text-sm text-[#697586]">{emptyMessage}</p>
            {emptyActionLabel && (
              <Link
                href={emptyActionHref}
                className="mt-5 inline-flex h-11 items-center justify-center rounded-lg bg-[#10a957] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#078e47]"
              >
                {emptyActionLabel}
              </Link>
            )}
          </div>
        )}
      </section>
    </>
  );
}
