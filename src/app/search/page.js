import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import ProductListing from "@/components/product/ProductListing";
import PageHeader from "@/components/ui/PageHeader";
import { getProductsHref, parsePage } from "@/lib/products";
import { searchProducts } from "@/services/products";

export const metadata = { title: "Search Results" };

export default async function SearchPage({ searchParams }) {
  const { q = "", sort, page: pageParam } = await searchParams;
  const page = parsePage(pageParam);
  const results = await searchProducts({ text: q, page, sort });

  return (
    <div className="bg-gray-50/50">
      <PageHeader
        title="Search Results"
        subtitle={`We found ${results.total} products for "${q}"`}
        icon={faMagnifyingGlass}
      />
      <div className="container mx-auto px-4 py-8">
        <ProductListing
          {...results}
          page={page}
          sort={sort}
          getHref={(changes) => getProductsHref({ q, sort }, changes, "/search")}
        />
      </div>
    </div>
  );
}
