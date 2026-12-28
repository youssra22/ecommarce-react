import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { formatDate } from "@/lib/date";
import { formatPrice } from "@/lib/price";

function Badge({ isDone, children }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium ${isDone ? "bg-primary-100 text-primary-700" : "bg-amber-100 text-amber-800"}`}
    >
      {children}
    </span>
  );
}

export default function OrderCard({ order }) {
  const { number, date, total, shipping, tax, address, items } = order;
  const rows = [
    { label: "Shipping", value: shipping },
    { label: "Tax", value: tax },
  ].filter(({ value }) => value > 0);

  return (
    <details className="group rounded-2xl border border-gray-100 bg-white shadow-sm">
      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-6 gap-y-3 p-5">
        <div className="w-full sm:w-auto sm:flex-1">
          <h2 className="font-bold">Order #{number}</h2>
          <p className="text-sm text-gray-500">
            {formatDate(date)} · {items.length} {items.length === 1 ? "item" : "items"} ·{" "}
            {order.isCard ? "Paid online" : "Cash on delivery"}
          </p>
        </div>
        <div className="flex gap-2">
          <Badge isDone={order.isPaid}>{order.isPaid ? "Paid" : "Not paid yet"}</Badge>
          <Badge isDone={order.isDelivered}>
            {order.isDelivered ? "Delivered" : "Processing"}
          </Badge>
        </div>
        <p className="ml-auto text-lg font-bold text-primary-600">{formatPrice(total)}</p>
        <FontAwesomeIcon
          icon={faChevronDown}
          className="text-gray-400 transition-transform group-open:rotate-180"
        />
      </summary>

      <div className="border-t border-gray-100 p-5">
        <ul className="space-y-4">
          {items.map(({ id, title, image, count, price }) => (
            <li key={id} className="flex items-center gap-4 text-sm">
              <Image
                src={image}
                alt=""
                width={64}
                height={64}
                className="h-16 w-16 rounded-lg bg-gray-50 object-contain p-1"
              />
              <div className="min-w-0 flex-1">
                <Link
                  href={`/products/${id}`}
                  className="line-clamp-2 font-medium transition-colors hover:text-primary-600"
                >
                  {title}
                </Link>
                <p className="text-gray-500">
                  {count} × {formatPrice(price)}
                </p>
              </div>
              <p className="font-medium">{formatPrice(price * count)}</p>
            </li>
          ))}
        </ul>
        {rows.map(({ label, value }) => (
          <p key={label} className="mt-4 flex justify-between text-sm text-gray-600">
            {label}
            <span>{formatPrice(value)}</span>
          </p>
        ))}
        {address && (
          <div className="mt-5 rounded-xl bg-gray-50 p-4 text-sm">
            <h3 className="mb-1 font-medium">Shipping address</h3>
            <p className="text-gray-600">
              <bdi>{address.details}</bdi>, <bdi>{address.city}</bdi>
            </p>
            <p className="text-gray-600">{address.phone}</p>
          </div>
        )}
      </div>
    </details>
  );
}
