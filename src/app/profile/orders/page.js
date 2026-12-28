import { faBoxOpen } from "@fortawesome/free-solid-svg-icons";
import OrderCard from "@/components/orders/OrderCard";
import Alert from "@/components/ui/Alert";
import EmptyState from "@/components/ui/EmptyState";
import PageHeader from "@/components/ui/PageHeader";
import { getToken, requireUser } from "@/lib/session";
import { getOrders } from "@/services/orders";

export const metadata = { title: "My Orders" };

export default async function OrdersPage({ searchParams }) {
  const [{ placed, payment }, user] = await Promise.all([
    searchParams,
    requireUser("/profile/orders"),
  ]);
  const orders = await getOrders(await getToken(), user.id);

  return (
    <div className="bg-gray-50/50">
      <PageHeader
        title="My Orders"
        subtitle="Follow your orders and see what you bought"
        icon={faBoxOpen}
        parents={[{ href: "/profile", label: "My Account" }]}
      />
      <div className="container mx-auto space-y-4 px-4 py-8">
        {placed && (
          <Alert type="success">Thank you! Your order has been placed.</Alert>
        )}
        {payment && (
          <Alert type="success">
            Thank you! A paid order can take a minute to appear here. Refresh the page if
            you don&apos;t see it.
          </Alert>
        )}
        {orders.length === 0 ? (
          <EmptyState
            title="No orders yet"
            text="Your orders will appear here after your first purchase."
            href="/products"
            linkLabel="Start Shopping"
          />
        ) : (
          orders.map((order) => <OrderCard key={order.id} order={order} />)
        )}
      </div>
    </div>
  );
}
