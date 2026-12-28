import { faLayerGroup } from "@fortawesome/free-solid-svg-icons";
import CatalogGrid from "@/components/ui/CatalogGrid";
import PageHeader from "@/components/ui/PageHeader";
import { getCategories } from "@/services/catalog";

export const metadata = { title: "Categories" };

export default async function CategoriesPage() {
  return (
    <div className="bg-gray-50/50">
      <PageHeader
        title="All Categories"
        subtitle="Browse our wide range of product categories"
        icon={faLayerGroup}
      />
      <CatalogGrid
        items={await getCategories()}
        path="/categories"
        imageClassName="object-cover"
      />
    </div>
  );
}
