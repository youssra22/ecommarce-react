import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye } from "@fortawesome/free-solid-svg-icons";
import AddToCartButton from "@/components/cart/AddToCartButton";
import WishlistButton from "@/components/wishlist/WishlistButton";
import { getPricing } from "@/lib/price";
import { toItem } from "@/lib/store";
import Price from "./Price";
import Rating from "./Rating";

export default function ProductCard({ product }) {
  const { _id, title, imageCover, category, ratingsAverage, ratingsQuantity } = product;
  const { discountPercent } = getPricing(product);
  const item = toItem(product);
  const href = `/products/${_id}`;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white transition-shadow hover:shadow-md">
      <div className="relative h-60">
        <Image
          src={imageCover}
          alt=""
          fill
          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
          className="object-contain"
        />
        {discountPercent > 0 && (
          <span className="absolute top-3 left-3 rounded bg-red-600 px-2 py-1 text-xs text-white">
            -{discountPercent}%
          </span>
        )}
        <div className="absolute top-3 right-3 space-y-2">
          <WishlistButton item={item} />
          <Link
            href={href}
            aria-label={`View ${title}`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm transition-colors hover:text-primary-600"
          >
            <FontAwesomeIcon icon={faEye} />
          </Link>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="mb-1 text-xs text-gray-500">{category.name}</p>
        <h3 title={title} className="mb-1 font-medium">
          <Link
            href={href}
            className="line-clamp-2 transition-colors hover:text-primary-600"
          >
            {title}
          </Link>
        </h3>
        <div className="mt-auto space-y-2">
          <Rating average={ratingsAverage} count={ratingsQuantity} />
          <div className="flex items-center justify-between gap-2">
            <Price product={product} />
            <AddToCartButton item={item} />
          </div>
        </div>
      </div>
    </article>
  );
}
