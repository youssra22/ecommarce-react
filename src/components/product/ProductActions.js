"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBolt,
  faCartShopping,
  faHeart as faHeartFull,
} from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import QuantityInput from "@/components/cart/QuantityInput";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/price";

const buttonClass =
  "flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

export default function ProductActions({ item }) {
  const router = useRouter();
  const { wishlist, addToCart, toggleWishlist, isPending } = useStore();
  const [count, setCount] = useState(1);
  const isSaved = wishlist.some(({ id }) => id === item.id);
  const isDisabled = isPending(item.id) || item.stock < 1;

  async function buyNow() {
    if (await addToCart(item, count)) router.push("/checkout");
  }

  return (
    <div className="mt-6 space-y-4">
      <div>
        <p className="mb-2 text-sm font-medium text-gray-700">Quantity</p>
        <QuantityInput
          count={count}
          stock={item.stock}
          disabled={item.stock < 1}
          onChange={setCount}
        />
      </div>

      <p className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-4">
        <span className="text-gray-600">Total Price:</span>
        <span className="text-2xl font-bold text-primary-600">
          {formatPrice(item.price * count)}
        </span>
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          disabled={isDisabled}
          onClick={() => addToCart(item, count)}
          className={`${buttonClass} bg-primary-600 text-white hover:bg-primary-700`}
        >
          <FontAwesomeIcon icon={faCartShopping} />
          Add to Cart
        </button>
        <button
          type="button"
          disabled={isDisabled}
          onClick={buyNow}
          className={`${buttonClass} bg-gray-900 text-white hover:bg-gray-800`}
        >
          <FontAwesomeIcon icon={faBolt} />
          Buy Now
        </button>
      </div>

      <button
        type="button"
        aria-pressed={isSaved}
        disabled={isPending(`wishlist-${item.id}`)}
        onClick={() => toggleWishlist(item)}
        className={`${buttonClass} w-full border-2 border-gray-200 hover:border-primary-300 hover:text-primary-600 aria-pressed:border-red-200 aria-pressed:bg-red-50 aria-pressed:text-red-600`}
      >
        <FontAwesomeIcon icon={isSaved ? faHeartFull : faHeart} />
        {isSaved ? "In Wishlist" : "Add to Wishlist"}
      </button>
    </div>
  );
}
