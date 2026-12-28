"use client";

import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faTrash } from "@fortawesome/free-solid-svg-icons";
import AddToCartButton from "@/components/cart/AddToCartButton";
import EmptyState from "@/components/ui/EmptyState";
import PageHeader from "@/components/ui/PageHeader";
import StoreStatus from "@/components/ui/StoreStatus";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/price";

function WishlistItem({ item }) {
  const { toggleWishlist, isPending } = useStore();
  const { id, title, image, price, stock } = item;

  return (
    <li className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
      <Image
        src={image}
        alt=""
        width={80}
        height={80}
        className="h-20 w-20 shrink-0 rounded-xl bg-gray-50 object-contain p-1"
      />
      <div className="min-w-0 flex-1">
        <h2 className="font-medium">
          <Link
            href={`/products/${id}`}
            className="line-clamp-2 transition-colors hover:text-primary-600"
          >
            {title}
          </Link>
        </h2>
        <p className="mt-1 font-semibold text-primary-600">{formatPrice(price)}</p>
        {stock < 1 && <p className="text-sm text-red-700">Out of Stock</p>}
      </div>
      <AddToCartButton item={item} />
      <button
        type="button"
        aria-label={`Remove ${title}`}
        disabled={isPending(`wishlist-${id}`)}
        onClick={() => toggleWishlist(item)}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-colors hover:border-red-200 hover:text-red-500 disabled:opacity-50"
      >
        <FontAwesomeIcon icon={faTrash} />
      </button>
    </li>
  );
}

export default function Wishlist() {
  const { status, wishlist } = useStore();
  const count = wishlist.length;

  if (status !== "ready") return <StoreStatus status={status} path="/wishlist" />;

  return (
    <div className="bg-gray-50/50">
      <PageHeader
        title="My Wishlist"
        subtitle={`${count} ${count === 1 ? "item" : "items"} saved`}
        icon={faHeart}
      />
      {count === 0 ? (
        <EmptyState
          icon={faHeart}
          title="Your wishlist is empty"
          text="Tap the heart on any product to save it here."
          href="/products"
          linkLabel="Browse Products"
        />
      ) : (
        <ul className="container mx-auto space-y-4 px-4 py-8">
          {wishlist.map((item) => (
            <WishlistItem key={item.id} item={item} />
          ))}
        </ul>
      )}
    </div>
  );
}
