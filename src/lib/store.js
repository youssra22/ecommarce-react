import { getPricing } from "./price";

export const EMPTY_CART = { items: [], total: 0 };

export function toItem(product) {
  return {
    id: product._id,
    title: product.title,
    image: product.imageCover,
    category: product.category?.name,
    price: getPricing(product).current,
    stock: product.quantity,
  };
}

export function toCart({ cartId, data }) {
  return {
    id: cartId,
    items: data.products
      .filter(({ product }) => product)
      .map(({ product, count, price }) => ({ ...toItem(product), count, price })),
    total: data.totalCartPrice,
  };
}
