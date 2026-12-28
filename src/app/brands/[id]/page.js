import { notFound } from "next/navigation";
import ProductListing from "@/components/product/ProductListing";
import PageHeader from "@/components/ui/PageHeader";
import { getProductsHref, parsePage } from "@/lib/products";
import { getBrand } from "@/services/catalog";
import { getProducts } from "@/services/products";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const brand = await getBrand(id);
  if (!brand) notFound();
  return { title: brand.name };
}

export default async function BrandPage({ params, searchParams }) {
  const { id } = await params;
  const { sort, page: pageParam } = await searchParams;
  const brand = await getBrand(id);
  if (!brand) notFound();

  const page = parsePage(pageParam);
  const { products, total, pageCount } = await getProducts({ brand: id, page, sort });

  return (
    <div className="bg-gray-50/50">
      <PageHeader
        title={brand.name}
        subtitle={`Shop ${brand.name} products`}
        image={brand.image}
        color="violet"
        parents={[{ href: "/brands", label: "Brands" }]}
      />
      <div className="container mx-auto px-4 py-8">
        <ProductListing
          products={products}
          total={total}
          page={page}
          pageCount={pageCount}
          sort={sort}
          getHref={(changes) => getProductsHref({ sort }, changes, `/brands/${id}`)}
        />
      </div>
    </div>
  );
}
