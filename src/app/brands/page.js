import { faTags } from "@fortawesome/free-solid-svg-icons";
import CatalogGrid from "@/components/ui/CatalogGrid";
import PageHeader from "@/components/ui/PageHeader";
import { getBrands } from "@/services/catalog";

export const metadata = { title: "Brands" };

export default async function BrandsPage() {
  return (
    <div className="bg-gray-50/50">
      <PageHeader
        title="Top Brands"
        subtitle="Shop from your favorite brands"
        icon={faTags}
        color="violet"
      />
      <CatalogGrid
        items={await getBrands()}
        path="/brands"
        imageClassName="object-contain p-4"
      />
    </div>
  );
}
