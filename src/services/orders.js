import { sortByNewest, toOrder } from "@/lib/orders";
import { apiRequest } from "./api";

export function createCashOrder(token, cartId, shippingAddress) {
  return apiRequest(`/api/v1/orders/${cartId}`, {
    method: "POST",
    token,
    body: { shippingAddress },
  });
}

export async function createPayment(token, cartId, shippingAddress, siteUrl) {
  const { session } = await apiRequest(
    `/api/v1/orders/checkout-session/${cartId}?url=${encodeURIComponent(siteUrl)}`,
    { method: "POST", token, body: { shippingAddress } },
  );
  return session.url;
}

export async function getOrders(token, userId) {
  const orders = await apiRequest(
    `/api/v1/orders/user/${encodeURIComponent(userId)}`,
    { token },
  );
  return sortByNewest(orders.map(toOrder));
}
