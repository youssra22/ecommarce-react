"use server";

import { refresh } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { deleteToken, getToken } from "@/lib/session";
import { getCart } from "@/services/cart";
import { createCashOrder, createPayment } from "@/services/orders";

export async function placeOrder(previousState, formData) {
  const { details, phone, city, payment } = Object.fromEntries(formData);
  const shippingAddress = { details, phone, city };
  const values = { ...shippingAddress, payment };
  const token = await getToken();
  let nextUrl = "/profile/orders?placed=1";

  try {
    const cart = await getCart(token);
    if (cart.items.length === 0) return { error: "Your cart is empty.", values };

    if (payment === "card") {
      const siteUrl = (await headers()).get("origin");
      nextUrl = await createPayment(token, cart.id, shippingAddress, siteUrl);
    } else {
      await createCashOrder(token, cart.id, shippingAddress);
      refresh();
    }
  } catch (error) {
    if (error.status === 401) {
      await deleteToken();
      redirect("/login?next=/checkout");
    }
    if (error.status === 0) {
      return {
        error: "We lost the connection. Check My Orders before trying again.",
        values,
      };
    }
    return { error: error.message, values };
  }
  redirect(nextUrl);
}
