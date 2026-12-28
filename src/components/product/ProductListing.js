import EmptyState from "@/components/ui/EmptyState";
import Pagination from "@/components/ui/Pagination";
import { SORT_OPTIONS } from "@/lib/products";
import { PRODUCTS_PER_PAGE } from "@/services/products";
import ProductGrid from "./ProductGrid";
import SortSelect from "./SortSelect";

export default function ProductListing({
  products,
  total,
  page,
  pageCount,
  sort = "",
  getHref,
}) {
  if (products.length === 0) {
    return (
      <EmptyState
        title="No Products Found"
        text="There are no products here yet. Please check back soon."
        href="/products"
        linkLabel="View All Products"
      />
    );
  }

  const start = (page - 1) * PRODUCTS_PER_PAGE;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-gray-500">
          Showing {start + 1}–{start + products.length} of {total} products
        </p>
        <SortSelect
          value={sort}
          options={SORT_OPTIONS.map((option) => ({
            ...option,
            href: getHref({ sort: option.value }),
          }))}
        />
      </div>
      <ProductGrid products={products} />
      <Pagination
        page={page}
        pageCount={pageCount}
        getHref={(number) => getHref({ page: number })}
      />
    </>
  );
}
