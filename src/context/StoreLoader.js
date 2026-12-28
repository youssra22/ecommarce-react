import { getToken, getUser } from "@/lib/session";
import { getCart } from "@/services/cart";
import { getWishlist } from "@/services/wishlist";
import { StoreSync } from "./StoreContext";

async function loadStore() {
  if (!(await getUser())) return { status: "guest" };

  try {
    const token = await getToken();
    const [cart, wishlist] = await Promise.all([getCart(token), getWishlist(token)]);
    return { status: "ready", cart, wishlist };
  } catch (error) {
    return { status: error.status === 401 ? "expired" : "failed" };
  }
}

export default async function StoreLoader() {
  return <StoreSync data={await loadStore()} />;
}
