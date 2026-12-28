"use client";

import { useStore } from "@/context/StoreContext";

export default function CountBadge({ list }) {
  const { cart, wishlist } = useStore();
  const count = list === "cart" ? cart.items.length : wishlist.length;

  if (count === 0) return null;

  return (
    <span className="absolute top-0 right-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary-600 px-1 text-xs font-bold text-white">
      {count}
    </span>
  );
}
