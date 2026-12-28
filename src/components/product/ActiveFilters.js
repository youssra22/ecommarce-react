import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { getProductsHref } from "@/lib/products";

export default function ActiveFilters({ params, category, subcategory }) {
  const filters = Object.entries({ category, subcategory }).filter(([, item]) => item);

  if (filters.length === 0) return null;

  return (
    <div className="mb-6 flex flex-wrap items-center gap-3 text-sm">
      <span className="text-gray-600">Active Filters:</span>
      {filters.map(([key, { name }]) => (
        <Link
          key={key}
          href={getProductsHref(params, { [key]: undefined })}
          aria-label={`Remove filter ${name}`}
          className="flex items-center gap-2 rounded-full bg-primary-100 px-3 py-1.5 font-medium text-primary-700 transition-colors hover:bg-primary-200"
        >
          {name}
          <FontAwesomeIcon icon={faXmark} className="text-xs" />
        </Link>
      ))}
    </div>
  );
}
