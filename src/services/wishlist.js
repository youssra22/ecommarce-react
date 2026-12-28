import { toItem } from "@/lib/store";
import { apiRequest } from "./api";

const PATH = "/api/v1/wishlist";

export async function getWishlist(token) {
  const { data } = await apiRequest(PATH, { token });
  return data.filter(Boolean).map(toItem);
}

export function addToWishlist(token, productId) {
  return apiRequest(PATH, { method: "POST", token, body: { productId } });
}

export function removeFromWishlist(token, productId) {
  return apiRequest(`${PATH}/${encodeURIComponent(productId)}`, {
    method: "DELETE",
    token,
  });
}
