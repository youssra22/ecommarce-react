"use client";

import { useActionState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartShopping,
  faCity,
  faCreditCard,
  faLocationDot,
  faLock,
  faMoneyBillWave,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { placeOrder } from "@/actions/orders";
import Alert from "@/components/ui/Alert";
import EmptyState from "@/components/ui/EmptyState";
import Field from "@/components/ui/Field";
import PageHeader from "@/components/ui/PageHeader";
import StoreStatus from "@/components/ui/StoreStatus";
import SubmitButton from "@/components/ui/SubmitButton";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/price";

const paymentMethods = [
  { id: "cash", icon: faMoneyBillWave, title: "Cash on Delivery" },
  { id: "card", icon: faCreditCard, title: "Pay Online" },
];

const cardClass = "rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6";

export default function Checkout() {
  const { status, cart } = useStore();
  const [{ error, values }, formAction] = useActionState(placeOrder, {
    values: { payment: "cash" },
  });

  if (status !== "ready") return <StoreStatus status={status} path="/checkout" />;

  return (
    <div className="bg-gray-50/50">
      <PageHeader
        title="Checkout"
        subtitle="Tell us where to deliver your order"
        icon={faLock}
        parents={[{ href: "/cart", label: "Shopping Cart" }]}
      />
      {cart.items.length === 0 ? (
        <EmptyState
          icon={faCartShopping}
          title="Your cart is empty"
          text="Add a product to your cart before you check out."
          href="/products"
          linkLabel="Start Shopping"
        />
      ) : (
        <form
          action={formAction}
          className="container mx-auto grid items-start gap-8 px-4 py-8 lg:grid-cols-[2fr_1fr]"
        >
          <div className={`space-y-5 ${cardClass}`}>
            <h2 className="text-lg font-bold">Shipping Address</h2>
            <Field
              label="City"
              name="city"
              icon={faCity}
              autoComplete="address-level2"
              placeholder="Cairo"
              defaultValue={values.city}
            />
            <Field
              label="Phone Number"
              name="phone"
              type="tel"
              icon={faPhone}
              autoComplete="tel"
              pattern="01[0125][0-9]{8}"
              title="An Egyptian mobile number, such as 01012345678"
              placeholder="01012345678"
              defaultValue={values.phone}
            />
            <Field
              label="Address"
              name="details"
              icon={faLocationDot}
              autoComplete="street-address"
              placeholder="Street, building and apartment"
              defaultValue={values.details}
            />
            <h2 className="text-lg font-bold">Payment Method</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {paymentMethods.map(({ id, icon, title }) => (
                <label
                  key={id}
                  className="flex cursor-pointer items-center gap-4 rounded-xl border-2 border-gray-200 p-4 font-semibold transition-colors has-checked:border-primary-600 has-checked:bg-primary-50"
                >
                  <input
                    type="radio"
                    name="payment"
                    value={id}
                    defaultChecked={id === values.payment}
                    className="h-4 w-4 accent-primary-600"
                  />
                  <FontAwesomeIcon icon={icon} className="text-xl text-primary-600" />
                  {title}
                </label>
              ))}
            </div>
          </div>

          <aside className={`space-y-5 ${cardClass}`}>
            <h2 className="text-lg font-bold">Your Order</h2>
            <ul className="space-y-3 text-sm">
              {cart.items.map(({ id, title, price, count }) => (
                <li key={id} className="flex justify-between gap-4">
                  <span>
                    {count} × {title}
                  </span>
                  <span className="shrink-0 font-medium">{formatPrice(price * count)}</span>
                </li>
              ))}
            </ul>
            <p className="flex justify-between gap-4 border-t border-gray-100 pt-4 text-lg font-bold">
              Total
              <span className="text-primary-600">{formatPrice(cart.total)}</span>
            </p>
            {error && <Alert>{error}</Alert>}
            <SubmitButton>Place Order</SubmitButton>
          </aside>
        </form>
      )}
    </div>
  );
}
