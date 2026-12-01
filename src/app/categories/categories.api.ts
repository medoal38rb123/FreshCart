import type { AllProductsResponseType, Category, Daum } from "../(home)/AllProducts/AllProducts.interface";

interface CategoriesResponse {
  data: Category[];
}

function getBaseUrl() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  if (!baseUrl) throw new Error("Store service is not configured.");
  return baseUrl;
}

export async function getCategories(): Promise<Category[]> {
  const response = await fetch(`${getBaseUrl()}/api/v1/categories`);
  if (!response.ok) throw new Error("Unable to load categories.");
  const result = await response.json() as CategoriesResponse;
  return result.data;
}

export async function getCategoryProducts(categoryId: string): Promise<Daum[]> {
  const categoryResponse = await fetch(`${getBaseUrl()}/api/v1/categories/${encodeURIComponent(categoryId)}`);
  if (categoryResponse.ok) {
    const categoryResult = await categoryResponse.json() as { data?: { products?: Daum[] } };
    if (Array.isArray(categoryResult.data?.products)) return categoryResult.data.products;
  }

  const query = new URLSearchParams({ category: categoryId });
  const response = await fetch(`${getBaseUrl()}/api/v1/products?${query.toString()}`);
  if (!response.ok) throw new Error("Unable to load products in this category.");
  const result = await response.json() as AllProductsResponseType;
  return result.data;
}
