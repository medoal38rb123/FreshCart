import ShopProductGrid from "../../components/ShopProductGrid/ShopProductGrid";
import { getAllProducts } from "../(home)/AllProducts/AllProducts.api";
import type { Daum } from "../(home)/AllProducts/AllProducts.interface";

export default async function ShopPage() {
  let products: Daum[] = [];

  try {
    products = await getAllProducts();
  } catch {
    // Keep the shop route available if the product service is temporarily unavailable.
  }

  return <ShopProductGrid products={products} />;
}
