import CategoryDirectory from "../../components/CategoryDirectory/CategoryDirectory";
import ShopProductGrid from "../../components/ShopProductGrid/ShopProductGrid";
import { getCategories, getCategoryProducts } from "./categories.api";
import type { Category, Daum } from "../(home)/AllProducts/AllProducts.interface";

function normalizeName(value: string) {
  return value.toLocaleLowerCase().replace(/[’']/g, "'").trim();
}

export default async function CategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ categoryName?: string | string[] }>;
}) {
  const params = await searchParams;
  const selectedName = Array.isArray(params.categoryName) ? params.categoryName[0] : params.categoryName;
  let categories: Category[] = [];

  try {
    categories = await getCategories();
  } catch {
    return <CategoryDirectory categories={[]} />;
  }

  if (!selectedName) return <CategoryDirectory categories={categories} />;

  const selectedCategory = categories.find((category) => normalizeName(category.name) === normalizeName(selectedName));
  if (!selectedCategory) return <CategoryDirectory categories={categories} />;

  let products: Daum[] = [];
  try {
    products = await getCategoryProducts(selectedCategory._id);
  } catch {
    // Keep the selected category visible if its products cannot be loaded.
  }

  return (
    <ShopProductGrid
      products={products}
      title={selectedCategory.name}
      description={`Shop products in ${selectedCategory.name}`}
      emptyMessage="No products found in this category."
      emptyActionLabel="View All Products"
    />
  );
}
