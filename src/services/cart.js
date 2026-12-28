import { EMPTY_CART, toCart } from "@/lib/store";
import { apiRequest } from "./api";

const PATH = "/api/v1/cart";

export async function getCart(token) {
  try {
    return toCart(await apiRequest(PATH, { token }));
  } catch (error) {
    if (error.status === 404) return EMPTY_CART;
    throw error;
  }
}

export function setCartCount(token, productId, count) {
  return apiRequest(`${PATH}/${encodeURIComponent(productId)}`, {
    method: "PUT",
    token,
    body: { count: String(count) },
  });
}

export async function addToCart(token, productId, count) {
  await apiRequest(PATH, { method: "POST", token, body: { productId } });
  if (count === 1) return;

  const { items } = await getCart(token);
  const item = items.find(({ id }) => id === productId);
  if (item) await setCartCount(token, productId, item.count + count - 1);
}

export function removeFromCart(token, productId) {
  return apiRequest(`${PATH}/${encodeURIComponent(productId)}`, {
    method: "DELETE",
    token,
  });
}

export function clearCart(token) {
  return apiRequest(PATH, { method: "DELETE", token });
}
