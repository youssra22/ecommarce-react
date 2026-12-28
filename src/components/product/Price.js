import { formatPrice, getPricing } from "@/lib/price";

export default function Price({ product }) {
  const { current, original } = getPricing(product);

  if (!original) {
    return (
      <span className="text-lg font-bold text-gray-800">{formatPrice(current)}</span>
    );
  }

  return (
    <span className="flex flex-wrap items-baseline gap-x-2">
      <ins className="text-lg font-bold text-primary-600 no-underline">
        {formatPrice(current)}
      </ins>
      <del className="text-sm text-gray-500">{formatPrice(original)}</del>
    </span>
  );
}
