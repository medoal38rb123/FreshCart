type CatalogSkeletonVariant =
  | "home-products"
  | "home-categories"
  | "product-grid"
  | "search"
  | "categories"
  | "brands"
  | "product-detail"
  | "home";

function Block({
  className = "",
  tone = "default",
}: {
  className?: string;
  tone?: "default" | "light";
}) {
  const color = tone === "light" ? "bg-white/40" : "bg-slate-200/80";
  return <div aria-hidden="true" className={`animate-pulse rounded-lg ${color} ${className}`} />;
}

function ProductCards({ count = 5 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5 xl:gap-5">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="overflow-hidden rounded-xl border border-[#e6e9ed] bg-white p-2.5 sm:p-3">
          <Block className="aspect-square w-full rounded-lg" />
          <Block className="mt-3 h-3 w-1/3" />
          <Block className="mt-2 h-4 w-4/5" />
          <Block className="mt-2 h-3 w-2/3" />
          <Block className="mt-4 h-7 w-1/2" />
        </div>
      ))}
    </div>
  );
}

function SectionHeading({ wide = false }: { wide?: boolean }) {
  return (
    <div className="mb-5 flex items-center justify-between sm:mb-7">
      <Block className={`h-6 ${wide ? "w-52" : "w-40"}`} />
      <Block className="h-4 w-28" />
    </div>
  );
}

function HomeProducts() {
  return (
    <section className="mx-auto w-[calc(100%-32px)] max-w-[1600px] pt-16 sm:w-[calc(100%-48px)] sm:pt-20 lg:pt-24">
      <SectionHeading wide />
      <ProductCards />
    </section>
  );
}

function HomeCategories() {
  return (
    <section className="mx-auto w-[calc(100%-32px)] max-w-[1600px] pt-12 sm:w-[calc(100%-48px)] sm:pt-16 lg:pt-20">
      <SectionHeading />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="flex min-h-32 flex-col items-center justify-center gap-3 rounded-xl border border-[#e7eaee] bg-white p-3 sm:min-h-35.5">
            <Block className="h-19 w-19 rounded-full" />
            <Block className="h-3 w-3/5" />
          </div>
        ))}
      </div>
    </section>
  );
}

function PageHeader({ color = "green" }: { color?: "green" | "purple" }) {
  return (
    <div className={`${color === "green" ? "bg-linear-to-r from-[#10aa52] to-[#35d778]" : "bg-linear-to-r from-[#812cff] to-[#ad64ff]"} px-4 py-8 sm:px-8 sm:py-10`}>
      <div className="mx-auto max-w-[1600px]">
        <Block tone="light" className="mb-5 h-3 w-36 opacity-80" />
        <div className="flex items-center gap-4">
          <Block tone="light" className="h-14 w-14 rounded-2xl" />
          <div className="space-y-2">
            <Block tone="light" className="h-8 w-48 sm:w-64" />
            <Block tone="light" className="h-4 w-56 opacity-75 sm:w-80" />
          </div>
        </div>
      </div>
    </div>
  );
}

function HomePageSkeleton() {
  return (
    <>
      <Block className="h-[390px] w-full rounded-none sm:h-[455px] lg:h-[520px]" />
      <HomeCategories />
      <HomeProducts />
    </>
  );
}

export default function CatalogSkeleton({
  variant,
}: {
  variant: CatalogSkeletonVariant;
}) {
  return (
    <div role="status" aria-label="Loading content" aria-busy="true">
      <span className="sr-only">Loading content…</span>
      {variant === "home-products" && <HomeProducts />}
      {variant === "home-categories" && <HomeCategories />}
      {(variant === "product-grid" || variant === "search") && (
        <>
          <PageHeader />
          <section className="mx-auto min-h-[50vh] w-[calc(100%-32px)] max-w-[1600px] py-7 sm:w-[calc(100%-48px)] sm:py-9">
            {variant === "search" && (
              <div className="mb-7 grid grid-cols-1 gap-3 rounded-xl border border-[#e6e9ed] bg-white p-4 sm:grid-cols-2 lg:grid-cols-6">
                {Array.from({ length: 6 }, (_, index) => <Block key={index} className="h-11" />)}
              </div>
            )}
            <Block className="mb-4 h-3 w-28" />
            <ProductCards />
          </section>
        </>
      )}
      {variant === "categories" && (
        <>
          <PageHeader />
          <section className="mx-auto grid w-[calc(100%-32px)] max-w-360 grid-cols-2 gap-4 py-8 sm:w-[calc(100%-48px)] sm:grid-cols-3 sm:py-10 lg:grid-cols-4 xl:grid-cols-5 xl:gap-5">
            {Array.from({ length: 10 }, (_, index) => (
              <div key={index} className="flex min-h-55 flex-col items-center rounded-2xl border border-[#e9edf0] bg-white p-4 sm:min-h-67.5 sm:p-5">
                <Block className="h-36 w-full sm:h-47.5" />
                <Block className="mt-4 h-4 w-3/5" />
              </div>
            ))}
          </section>
        </>
      )}
      {variant === "brands" && (
        <>
          <PageHeader color="purple" />
          <section className="mx-auto grid w-[calc(100%-32px)] max-w-360 grid-cols-2 gap-3 py-7 sm:w-[calc(100%-48px)] sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-6">
            {Array.from({ length: 12 }, (_, index) => (
              <div key={index} className="rounded-xl border border-[#ececf1] bg-white p-3">
                <Block className="aspect-square w-full rounded-lg" />
                <Block className="mx-auto mt-3 h-3 w-3/5" />
              </div>
            ))}
          </section>
        </>
      )}
      {variant === "product-detail" && (
        <section className="mx-auto grid min-h-[55vh] w-[calc(100%-32px)] max-w-360 gap-8 py-10 sm:w-[calc(100%-48px)] lg:grid-cols-2 lg:gap-12">
          <Block className="aspect-square w-full rounded-2xl" />
          <div className="space-y-5 py-2">
            <Block className="h-5 w-1/2" />
            <Block className="h-9 w-4/5" />
            <Block className="h-4 w-1/3" />
            <Block className="mt-8 h-9 w-1/3" />
            <Block className="h-4 w-1/4" />
            <Block className="h-28 w-full" />
            <Block className="h-12 w-2/3" />
          </div>
        </section>
      )}
      {variant === "home" && <HomePageSkeleton />}
    </div>
  );
}
