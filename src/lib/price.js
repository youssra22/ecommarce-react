export function getPricing({ price, priceAfterDiscount }) {
  if (!priceAfterDiscount || priceAfterDiscount >= price) {
    return { current: price, original: null, discountPercent: 0 };
  }
  return {
    current: priceAfterDiscount,
    original: price,
    discountPercent: Math.round((1 - priceAfterDiscount / price) * 100),
  };
}

export function formatPrice(amount) {
  return `${amount} EGP`;
}
