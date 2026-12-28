"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { useStore } from "@/context/StoreContext";

export default function AddToCartButton({ item }) {
  const { addToCart, isPending } = useStore();

  return (
    <button
      type="button"
      aria-label={`Add ${item.title} to cart`}
      disabled={isPending(item.id) || item.stock < 1}
      onClick={() => addToCart(item)}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <FontAwesomeIcon icon={faPlus} />
    </button>
  );
}
