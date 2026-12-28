import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/price";
import QuantityInput from "./QuantityInput";

export default function CartItem({ item }) {
  const { setCartCount, removeFromCart, isPending } = useStore();
  const { id, title, image, category, price, count, stock } = item;
  const disabled = isPending(id) || isPending("cart");

  return (
    <li className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:gap-6 sm:p-5">
      <Link
        href={`/products/${id}`}
        className="relative h-24 w-24 shrink-0 rounded-xl bg-gray-50 sm:h-32 sm:w-32"
      >
        <Image src={image} alt="" fill sizes="128px" className="object-contain p-2" />
      </Link>
      <div className="min-w-0 flex-1">
        <h2 className="font-semibold">
          <Link
            href={`/products/${id}`}
            className="line-clamp-2 transition-colors hover:text-primary-600"
          >
            {title}
          </Link>
        </h2>
        {category && (
          <p className="mt-2 inline-block rounded-full bg-primary-50 px-3 py-1 text-xs text-primary-700">
            {category}
          </p>
        )}
        <p className="mt-2 font-bold text-primary-600">{formatPrice(price)}</p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <QuantityInput
            count={count}
            stock={stock}
            disabled={disabled}
            onChange={(newCount) => setCartCount(id, newCount)}
          />
          <div className="flex items-center gap-4">
            <p className="text-lg font-bold">
              <span className="sr-only">Total: </span>
              {formatPrice(price * count)}
            </p>
            <button
              type="button"
              aria-label={`Remove ${title}`}
              disabled={disabled}
              onClick={() => removeFromCart(id)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-500 transition-colors hover:bg-red-100 disabled:opacity-50"
            >
              <FontAwesomeIcon icon={faTrash} />
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}
