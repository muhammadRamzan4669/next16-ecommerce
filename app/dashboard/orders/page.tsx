import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth-actions";
import { getOrders } from "@/lib/order-actions";
import OrdersList from "@/components/orders-list";

export const metadata: Metadata = {
  title: "My Orders",
  description: "View your order history",
};

export default async function OrdersPage() {
  const session = await getSession();
  if (!session?.user) {
    redirect("/login");
  }

  const orders = await getOrders();

  return (
    <main className="container mx-auto px-4 py-8 max-w-7xl">
      <h1 className="text-4xl font-bold tracking-tight mb-8">My Orders</h1>
      <OrdersList orders={orders} />
    </main>
  );
}
