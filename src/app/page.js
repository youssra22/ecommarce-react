import Link from "next/link";
import CategoryGrid from "@/components/home/CategoryGrid";
import FeatureCards from "@/components/home/FeatureCards";
import HeroSlider from "@/components/home/HeroSlider";
import PromoBanners from "@/components/home/PromoBanners";
import SectionTitle from "@/components/home/SectionTitle";
import ProductGrid from "@/components/product/ProductGrid";
import { getProducts } from "@/services/products";

export default async function HomePage() {
  const { products } = await getProducts();

  return (
    <>
      <h1 className="sr-only">FreshCart online store</h1>
      <HeroSlider />
      <FeatureCards />
      <CategoryGrid />
      <PromoBanners />
      <section className="container mx-auto px-4 py-10">
        <div className="mb-8">
          <SectionTitle text="Featured" highlight="Products" />
        </div>
        <ProductGrid products={products} />
        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="inline-block rounded-full bg-primary-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-primary-700"
          >
            View All Products
          </Link>
        </div>
      </section>
    </>
  );
}
