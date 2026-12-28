"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as faHeartFull } from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import { useStore } from "@/context/StoreContext";

export default function WishlistButton({ item }) {
  const { wishlist, toggleWishlist, isPending } = useStore();
  const isSaved = wishlist.some(({ id }) => id === item.id);

  return (
    <button
      type="button"
      aria-label={`${item.title} in wishlist`}
      aria-pressed={isSaved}
      disabled={isPending(`wishlist-${item.id}`)}
      onClick={() => toggleWishlist(item)}
      className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm transition-colors hover:text-red-500 disabled:opacity-60 aria-pressed:text-red-500"
    >
      <FontAwesomeIcon icon={isSaved ? faHeartFull : faHeart} />
    </button>
  );
}
