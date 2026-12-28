import Link from "next/link";
import { notFound } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFolderOpen } from "@fortawesome/free-solid-svg-icons";
import EmptyState from "@/components/ui/EmptyState";
import PageHeader from "@/components/ui/PageHeader";
import { getCategories, getCategory, getSubcategories } from "@/services/catalog";

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map(({ _id }) => ({ id: _id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const category = await getCategory(id);
  if (!category) notFound();
  return { title: category.name };
}

export default async function CategoryPage({ params }) {
  const { id } = await params;
  const [category, allSubcategories] = await Promise.all([
    getCategory(id),
    getSubcategories(),
  ]);
  if (!category) notFound();
  const subcategories = allSubcategories.filter(({ category }) => category === id);

  return (
    <div className="bg-gray-50/50">
      <PageHeader
        title={category.name}
        subtitle="Choose a subcategory to browse products"
        image={category.image}
        parents={[{ href: "/categories", label: "Categories" }]}
      />

      <div className="container mx-auto px-4 py-10">
        {subcategories.length === 0 ? (
          <EmptyState
            title="No Subcategories Yet"
            text={`${category.name} has no subcategories yet. Please check back soon.`}
            href="/categories"
            linkLabel="View All Categories"
          />
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-lg font-bold">
                {subcategories.length} Subcategories in {category.name}
              </h2>
              <Link
                href={`/products?category=${id}`}
                className="font-medium text-primary-600 hover:text-primary-700"
              >
                View all products
              </Link>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {subcategories.map(({ _id, name }) => (
                <li key={_id}>
                  <Link
                    href={`/products?subcategory=${_id}`}
                    className="group block h-full rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl"
                  >
                    <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary-50 transition-colors group-hover:bg-primary-100">
                      <FontAwesomeIcon
                        icon={faFolderOpen}
                        className="text-2xl text-primary-600"
                      />
                    </span>
                    <span className="text-lg font-bold transition-colors group-hover:text-primary-600">
                      {name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
