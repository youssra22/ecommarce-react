import Link from "next/link";
import { formatPrice, getPricing } from "@/lib/price";
import { toItem } from "@/lib/store";
import ProductActions from "./ProductActions";
import Rating from "./Rating";

export default function ProductSummary({ product }) {
  const { title, category, brand, description, quantity } = product;
  const { current, original, discountPercent } = getPricing(product);

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-4 flex flex-wrap gap-2 text-xs">
        <Link
          href={`/products?category=${category._id}`}
          className="rounded-full bg-primary-50 px-3 py-1.5 text-primary-700 transition-colors hover:bg-primary-100"
        >
          {category.name}
        </Link>
        <Link
          href={`/brands/${brand._id}`}
          className="rounded-full bg-gray-100 px-3 py-1.5 text-gray-700 transition-colors hover:bg-gray-200"
        >
          {brand.name}
        </Link>
      </div>

      <h1 className="mb-3 text-2xl font-bold sm:text-3xl">{title}</h1>
      <Rating average={product.ratingsAverage} count={product.ratingsQuantity} />

      <p className="mt-4 flex flex-wrap items-center gap-3">
        <span className="text-3xl font-bold">{formatPrice(current)}</span>
        {original && (
          <>
            <del className="text-lg text-gray-500">{formatPrice(original)}</del>
            <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-700">
              Save {discountPercent}%
            </span>
          </>
        )}
      </p>

      <p className="mt-5 flex flex-wrap items-center gap-3 text-sm">
        {quantity > 0 ? (
          <>
            <span className="rounded-full bg-primary-50 px-3 py-1.5 text-primary-700">
              In Stock
            </span>
            <span className="text-gray-500">{quantity} available</span>
          </>
        ) : (
          <span className="rounded-full bg-red-50 px-3 py-1.5 text-red-700">
            Out of Stock
          </span>
        )}
      </p>

      <p className="mt-6 border-t border-gray-100 pt-6 leading-relaxed whitespace-pre-line text-gray-600">
        {description}
      </p>

      <ProductActions item={toItem(product)} />
    </div>
  );
}
