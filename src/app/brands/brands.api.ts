import type { Daum } from "../(home)/AllProducts/AllProducts.interface";

export interface BrandRecord {
  _id: string;
  name: string;
  slug: string;
  image: string;
  products?: Daum[];
}

interface BrandsResponse {
  data?: BrandRecord[] | BrandRecord | { brand?: BrandRecord; products?: Daum[] };
}

interface ProductsResponse {
  data?: Daum[];
}

function getBaseUrl() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  if (!baseUrl) throw new Error("Store service is not configured.");
  return baseUrl;
}

async function getJson(path: string): Promise<BrandsResponse> {
  const response = await fetch(`${getBaseUrl()}/api/v1/brands${path}`);
  if (!response.ok) throw new Error("Unable to load brands.");
  return await response.json() as BrandsResponse;
}

export async function getBrands(): Promise<BrandRecord[]> {
  const result = await getJson("");
  return Array.isArray(result.data) ? result.data : [];
}

export async function getBrandWithProducts(brandId: string): Promise<{ brand: BrandRecord; products: Daum[] } | null> {
  const result = await getJson(`/${encodeURIComponent(brandId)}`);
  const payload = result.data;
  const record = Array.isArray(payload) ? payload[0] : payload;
  if (!record || !("_id" in record)) return null;
  const brand = record as BrandRecord;
  const nestedProducts = brand.products ?? ("products" in record ? record.products : undefined);
  if (Array.isArray(nestedProducts)) return { brand, products: nestedProducts };

  const query = new URLSearchParams({ brand: brandId });
  const response = await fetch(`${getBaseUrl()}/api/v1/products?${query.toString()}`);
  if (!response.ok) throw new Error("Unable to load products for this brand.");
  const productsResult = await response.json() as ProductsResponse;
  return { brand, products: Array.isArray(productsResult.data) ? productsResult.data : [] };
}
