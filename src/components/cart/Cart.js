"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping, faTrash } from "@fortawesome/free-solid-svg-icons";
import EmptyState from "@/components/ui/EmptyState";
import PageHeader from "@/components/ui/PageHeader";
import StoreStatus from "@/components/ui/StoreStatus";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/price";
import CartItem from "./CartItem";

export default function Cart() {
  const { status, cart, clearCart, isPending } = useStore();
  const count = cart.items.length;

  if (status !== "ready") return <StoreStatus status={status} path="/cart" />;

  function handleClear() {
    if (window.confirm("Remove everything from your cart?")) clearCart();
  }

  return (
    <div className="bg-gray-50/50">
      <PageHeader
        title="Shopping Cart"
        subtitle={`You have ${count} ${count === 1 ? "item" : "items"} in your cart`}
        icon={faCartShopping}
      />
      {count === 0 ? (
        <EmptyState
          icon={faCartShopping}
          title="Your cart is empty"
          text="Looks like you haven't added anything to your cart yet."
          href="/products"
          linkLabel="Start Shopping"
        />
      ) : (
        <div className="container mx-auto grid items-start gap-8 px-4 py-8 lg:grid-cols-[2fr_1fr]">
          <div>
            <ul className="space-y-4">
              {cart.items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </ul>
            <button
              type="button"
              disabled={isPending("cart")}
              onClick={handleClear}
              className="mt-6 flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-red-600"
            >
              <FontAwesomeIcon icon={faTrash} />
              Clear all items
            </button>
          </div>

          <aside className="space-y-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold">Order Summary</h2>
            <p className="flex justify-between gap-4 border-t border-gray-100 pt-4 text-lg font-bold">
              Total
              <span className="text-primary-600">{formatPrice(cart.total)}</span>
            </p>
            <Link
              href="/checkout"
              className="block rounded-xl bg-primary-600 px-6 py-3.5 text-center font-semibold text-white transition-colors hover:bg-primary-700"
            >
              Proceed to Checkout
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
