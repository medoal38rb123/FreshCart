import { Suspense } from "react";
import CategoryBrowser from "../../components/CategoryBrowser/CategoryBrowser";
import FeaturedProducts from "../../components/FeaturedProducts/FeaturedProducts";
import HomeHero from "../../components/HomeHero/HomeHero";
import NewsletterSection from "../../components/NewsletterSection/NewsletterSection";
import PromoOffers from "../../components/PromoOffers/PromoOffers";
import StoreBenefits from "../../components/StoreBenefits/StoreBenefits";
import CatalogSkeleton from "../../components/CatalogSkeleton/CatalogSkeleton";
import { getAllProducts } from "./AllProducts/AllProducts.api";
import { getCategories } from "../categories/categories.api";
import type { Category } from "./AllProducts/AllProducts.interface";

async function HomeProducts() {
  const allProducts = await getAllProducts();
  return <FeaturedProducts products={allProducts} />;
}

async function HomeCategories() {
  let categories: Category[] = [];
  try {
    categories = await getCategories();
  } catch {
    // Keep the home page available if categories cannot be loaded.
  }
  return <CategoryBrowser categories={categories} />;
}
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <StoreBenefits />
      <Suspense fallback={<CatalogSkeleton variant="home-categories" />}>
        <HomeCategories />
      </Suspense>
      <PromoOffers />
      <Suspense fallback={<CatalogSkeleton variant="home-products" />}>
        <HomeProducts />
      </Suspense>
      <NewsletterSection />
    </>
  );
}
