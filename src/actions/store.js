"use server";

import { getToken, toActionError } from "@/lib/session";
import * as cartApi from "@/services/cart";
import * as wishlistApi from "@/services/wishlist";

async function run(change, load) {
  const token = await getToken();
  try {
    await change(token);
    return await load(token);
  } catch (error) {
    return toActionError(error);
  }
}

const loadCart = async (token) => ({ cart: await cartApi.getCart(token) });
const loadWishlist = async (token) => ({
  wishlist: await wishlistApi.getWishlist(token),
});

export async function addToCart(id, count) {
  return run((token) => cartApi.addToCart(token, id, count), loadCart);
}

export async function setCartCount(id, count) {
  return run((token) => cartApi.setCartCount(token, id, count), loadCart);
}

export async function removeFromCart(id) {
  return run((token) => cartApi.removeFromCart(token, id), loadCart);
}

export async function clearCart() {
  return run((token) => cartApi.clearCart(token), loadCart);
}

export async function addToWishlist(id) {
  return run((token) => wishlistApi.addToWishlist(token, id), loadWishlist);
}

export async function removeFromWishlist(id) {
  return run((token) => wishlistApi.removeFromWishlist(token, id), loadWishlist);
}
