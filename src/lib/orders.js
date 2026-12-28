export function toOrder(order) {
  return {
    id: order._id,
    number: order.id,
    date: order.createdAt,
    total: order.totalOrderPrice,
    shipping: order.shippingPrice ?? 0,
    tax: order.taxPrice ?? 0,
    isCard: order.paymentMethodType === "card",
    isPaid: order.isPaid,
    isDelivered: order.isDelivered,
    address: order.shippingAddress,
    items: order.cartItems
      .filter(({ product }) => product)
      .map(({ product, count, price }) => ({
        id: product._id,
        title: product.title,
        image: product.imageCover,
        count,
        price,
      })),
  };
}

export function sortByNewest(orders) {
  return orders.toSorted((a, b) => new Date(b.date) - new Date(a.date));
}
