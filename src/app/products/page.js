import { notFound } from "next/navigation";
import { faBoxOpen } from "@fortawesome/free-solid-svg-icons";
import ActiveFilters from "@/components/product/ActiveFilters";
import ProductListing from "@/components/product/ProductListing";
import PageHeader from "@/components/ui/PageHeader";
import { getProductsHref, parsePage } from "@/lib/products";
import { getCategory, getSubcategory } from "@/services/catalog";
import { getProducts } from "@/services/products";

async function load(getItem, id) {
  if (!id) return null;
  return (await getItem(id)) ?? notFound();
}

async function getFilters(params) {
  const [category, subcategory] = await Promise.all([
    load(getCategory, params.category),
    load(getSubcategory, params.subcategory),
  ]);
  const parentCategory = await load(getCategory, subcategory?.category);

  return { category, subcategory, parentCategory };
}

function getHeader({ category, subcategory, parentCategory }) {
  if (subcategory) {
    return {
      title: subcategory.name,
      subtitle: `Browse products in ${subcategory.name}`,
      image: parentCategory.image,
      parents: [
        { href: "/categories", label: "Categories" },
        { href: `/categories/${parentCategory._id}`, label: parentCategory.name },
      ],
    };
  }
  if (category) {
    return {
      title: category.name,
      subtitle: `Browse products in ${category.name}`,
      image: category.image,
      parents: [{ href: "/categories", label: "Categories" }],
    };
  }
  return {
    title: "All Products",
    subtitle: "Explore our complete product collection",
    icon: faBoxOpen,
  };
}

export async function generateMetadata({ searchParams }) {
  const { title } = getHeader(await getFilters(await searchParams));
  return { title };
}

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  const { sort, category, subcategory } = params;
  const page = parsePage(params.page);

  const filters = await getFilters(params);
  const { products, total, pageCount } = await getProducts({
    page,
    sort,
    category,
    subcategory,
  });

  return (
    <div className="bg-gray-50/50">
      <PageHeader {...getHeader(filters)} />

      <div className="container mx-auto px-4 py-8">
        <ActiveFilters params={params} {...filters} />

        <ProductListing
          products={products}
          total={total}
          page={page}
          pageCount={pageCount}
          sort={sort}
          getHref={(changes) => getProductsHref(params, changes)}
        />
      </div>
    </div>
  );
}
