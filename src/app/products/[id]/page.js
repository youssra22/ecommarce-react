import { notFound } from "next/navigation";
import ProductGallery from "@/components/product/ProductGallery";
import ProductReviews from "@/components/product/ProductReviews";
import ProductSummary from "@/components/product/ProductSummary";
import { getProduct, getProductReviews } from "@/services/products";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();
  return { title: product.title, description: product.description };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  const { title, images, imageCover } = product;

  return (
    <div className="container mx-auto space-y-8 px-4 py-6">
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-8">
        <ProductGallery images={images.length ? images : [imageCover]} title={title} />
        <ProductSummary product={product} />
      </div>
      <ProductReviews reviews={await getProductReviews(id)} />
    </div>
  );
}
