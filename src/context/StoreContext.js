"use client";

import { useRouter } from "next/navigation";
import { createContext, use, useCallback, useEffect, useState } from "react";
import * as actions from "@/actions/store";
import Toast from "@/components/ui/Toast";
import { EMPTY_CART } from "@/lib/store";

const StoreContext = createContext(null);

export function useStore() {
  return use(StoreContext);
}

export function StoreSync({ data }) {
  const { setStore } = useStore();

  useEffect(() => {
    setStore({ cart: EMPTY_CART, wishlist: [], ...data });
  }, [setStore, data]);

  return null;
}

export default function StoreProvider({ children }) {
  const router = useRouter();
  const [store, setStore] = useState({
    status: "loading",
    cart: EMPTY_CART,
    wishlist: [],
  });
  const [pendingIds, setPendingIds] = useState([]);
  const [toast, setToast] = useState(null);
  const closeToast = useCallback(() => setToast(null), []);

  async function run(id, action, message) {
    if (store.status === "guest") {
      const { pathname, search } = window.location;
      router.push(`/login?next=${encodeURIComponent(pathname + search)}`);
      return false;
    }

    setPendingIds((ids) => [...ids, id]);
    const result = await action().catch(() => ({
      error: "Could not reach the store. Please try again.",
    }));
    setPendingIds((ids) => ids.filter((other) => other !== id));

    if (result.error) {
      setToast({ message: result.error, type: "error" });
      return false;
    }
    setStore((current) => ({ ...current, ...result }));
    if (message) setToast({ message, type: "success" });
    return true;
  }

  const value = {
    ...store,
    setStore,
    isPending: (id) => store.status === "loading" || pendingIds.includes(id),

    addToCart: ({ id }, count = 1) =>
      run(id, () => actions.addToCart(id, count), "Added to your cart"),
    setCartCount: (id, count) => run(id, () => actions.setCartCount(id, count)),
    removeFromCart: (id) =>
      run(id, () => actions.removeFromCart(id), "Removed from your cart"),
    clearCart: () => run("cart", actions.clearCart, "Your cart is empty now"),
    toggleWishlist: ({ id }) =>
      store.wishlist.some((item) => item.id === id)
        ? run(
            `wishlist-${id}`,
            () => actions.removeFromWishlist(id),
            "Removed from your wishlist",
          )
        : run(
            `wishlist-${id}`,
            () => actions.addToWishlist(id),
            "Added to your wishlist",
          ),
  };

  return (
    <StoreContext value={value}>
      {children}
      <Toast toast={toast} onClose={closeToast} />
    </StoreContext>
  );
}
