import Checkout from "@/components/checkout/Checkout";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Checkout" };

export default async function CheckoutPage() {
  await requireUser("/checkout");

  return <Checkout />;
}
