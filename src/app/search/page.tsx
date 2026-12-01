import type { ReactNode } from "react";
import ShopProductGrid from "../../components/ShopProductGrid/ShopProductGrid";
import { getAllProducts } from "../(home)/AllProducts/AllProducts.api";
import type { Daum } from "../(home)/AllProducts/AllProducts.interface";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function selectedPrice(product: Daum) {
  return product.priceAfterDiscount && product.priceAfterDiscount < product.price
    ? product.priceAfterDiscount
    : product.price;
}

function FilterField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block text-xs font-semibold text-[#536174]">
      {label}
      {children}
    </label>
  );
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const query = first(params.q)?.trim() ?? "";
  const category = first(params.category) ?? "";
  const brand = first(params.brand) ?? "";
  const availability = first(params.availability) ?? "";
  const minText = first(params.minPrice) ?? "";
  const maxText = first(params.maxPrice) ?? "";
  const minPrice = minText ? Number(minText) : undefined;
  const maxPrice = maxText ? Number(maxText) : undefined;

  let allProducts: Daum[] = [];
  let loadFailed = false;
  try {
    allProducts = await getAllProducts();
  } catch {
    loadFailed = true;
  }

  const categories = [...new Set(allProducts.map((product) => product.category.name))].sort();
  const brands = [...new Set(allProducts.map((product) => product.brand.name))].sort();
  const normalizedQuery = query.toLocaleLowerCase();
  const products = allProducts.filter((product) => {
    const matchesQuery = !normalizedQuery ||
      [product.title, product.category.name, product.brand.name, product.description]
        .some((value) => value.toLocaleLowerCase().includes(normalizedQuery));
    const price = selectedPrice(product);
    return matchesQuery &&
      (!category || product.category.name === category) &&
      (!brand || product.brand.name === brand) &&
      (minPrice === undefined || !Number.isFinite(minPrice) || price >= minPrice) &&
      (maxPrice === undefined || !Number.isFinite(maxPrice) || price <= maxPrice) &&
      (availability !== "in-stock" || product.quantity > 0);
  });

  const filterForm = (
    <form
      action="/search"
      className="mb-7 rounded-xl border border-[#e6e9ed] bg-white p-4 shadow-[0_2px_7px_rgb(20_36_56/3%)] sm:p-5"
      role="search"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <FilterField label="Search products">
          <input
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Name, brand or keyword"
            className="mt-1.5 h-11 w-full rounded-lg border border-[#e1e6ec] px-3 text-sm font-normal text-[#263548] outline-none placeholder:text-[#929baa] focus:border-[#10a957] focus:ring-2 focus:ring-[#10a957]/10"
          />
        </FilterField>
        <FilterField label="Category">
          <select name="category" defaultValue={category} className="mt-1.5 h-11 w-full rounded-lg border border-[#e1e6ec] bg-white px-3 text-sm font-normal text-[#263548] outline-none focus:border-[#10a957]">
            <option value="">All categories</option>
            {categories.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </FilterField>
        <FilterField label="Brand">
          <select name="brand" defaultValue={brand} className="mt-1.5 h-11 w-full rounded-lg border border-[#e1e6ec] bg-white px-3 text-sm font-normal text-[#263548] outline-none focus:border-[#10a957]">
            <option value="">All brands</option>
            {brands.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </FilterField>
        <FilterField label="Minimum price (EGP)">
          <input name="minPrice" type="number" min="0" step="1" defaultValue={minText} placeholder="Any" className="mt-1.5 h-11 w-full rounded-lg border border-[#e1e6ec] px-3 text-sm font-normal text-[#263548] outline-none focus:border-[#10a957]" />
        </FilterField>
        <FilterField label="Maximum price (EGP)">
          <input name="maxPrice" type="number" min="0" step="1" defaultValue={maxText} placeholder="Any" className="mt-1.5 h-11 w-full rounded-lg border border-[#e1e6ec] px-3 text-sm font-normal text-[#263548] outline-none focus:border-[#10a957]" />
        </FilterField>
        <FilterField label="Availability">
          <select name="availability" defaultValue={availability} className="mt-1.5 h-11 w-full rounded-lg border border-[#e1e6ec] bg-white px-3 text-sm font-normal text-[#263548] outline-none focus:border-[#10a957]">
            <option value="">All products</option>
            <option value="in-stock">In stock</option>
          </select>
        </FilterField>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="submit" className="inline-flex h-11 items-center justify-center rounded-lg bg-[#10a957] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#078e47]">
          Search products
        </button>
        <a href="/search" className="inline-flex h-11 items-center px-3 text-sm font-medium text-[#697586] transition-colors hover:text-[#10a957]">
          Clear filters
        </a>
        <span className="ml-auto text-xs text-[#7b8794]">Prices use the current sale price when available.</span>
      </div>
    </form>
  );

  return (
    <ShopProductGrid
      products={products}
      title="Search Products"
      description={query ? `Results for “${query}”` : "Find the products you are looking for"}
      emptyMessage={loadFailed ? "Products are temporarily unavailable. Please try again shortly." : "Try a different keyword or adjust your filters."}
      emptyActionLabel={query || category || brand || minText || maxText || availability ? "Clear filters" : undefined}
      emptyActionHref="/search"
      beforeProducts={filterForm}
    />
  );
}
